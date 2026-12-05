---
name: verify-remote-save-order
description: Verify editor autosave ordering across navigation and remounts when editing the same saved project.
---

From the repository root, install the locked dependencies with Node 24, then run:

```sh
cd apps/codeimage
fnm exec --using=v24.14.0 ./node_modules/.bin/vitest run src/state/editor/remoteSync.test.ts
```

For a project, each request must settle before the next request starts, including the final write queued when the editor unmounts. Overlapping requests can leave old content on the server if the older request finishes last.

The suite drives the real `createRemoteSaves` scheduler with fake time and controlled request completion. It enumerates six combinations of unmount timing (before the indicator, after the indicator, and after the write joins the queue) and earlier request outcome (success or failure). Each replay remounts the editor scheduler for the same project and asserts request initiation order and final stored content. The suite also checks that another project's write can proceed independently. Coverage is bounded to those traces within one JavaScript module instance. Requests from separate browser tabs and server-side conflict handling are outside the bound.

A failing early-start assertion means a later write started while an earlier one was pending. A missing write means a snapshot was dropped at the debounce or disposal boundary. If the ordering contract changes, adapt the assertions to the new contract, replay the prior failing implementation, and rerun the corrected code. PR #804's `a086f73f` version of `remoteSync.ts` fails all six remount cases with an early start.

Review `createEditorSync.ts` alongside the scheduler to confirm that the adapter sends all remote writes through `createRemoteSaves`. The verified source blobs are `f0e8d441cd5151fe7a768ef94fc587c8dfd2c543` for `remoteSync.ts` and `790e3442a4d4bbf86ae6892709e949c988e3178c` for `createEditorSync.ts`. After either file changes, confirm the traces still describe the production code before updating these hashes.
