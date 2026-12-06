# @codeimage/app

## 2.0.0

### Major Changes

- [#739](https://github.com/riccardoperra/codeimage/pull/739) [`10b26ce`](https://github.com/riccardoperra/codeimage/commit/10b26cec0efee60f6a652d328c0cd408319d44ec) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Release CodeImage 2.0 with social export sizes, saved signatures, line marks, alt text, new window styles and the optional experimental Takumi export engine with automatic fallback. Introduce the shared editor layouts and a What’s new showcase with pointers to the controls.

  Run the editor and Node renderer on Solid 2. Keep the existing CodeUI controls available through the Solid 1 bridge during the migration.

### Minor Changes

- [#828](https://github.com/riccardoperra/codeimage/pull/828) - Add Obsidian, a black color palette you can select in Appearance, the command menu, or Dashboard settings. CodeImage remembers your choice across reloads. Update the shared controls to CodeUI 0.6.0 and Kobalte 2.1.0.

- [#827](https://github.com/riccardoperra/codeimage/pull/827) - Add 15 editor themes and credit the applied theme's author in the picker. New images start with the Accent wash surface. The wash now covers the active tab, and the window border stays visible on top of the tabs. Remove the Orb theme card style and move the theme card choice from Experiments to Appearance.

- [#736](https://github.com/riccardoperra/codeimage/pull/736) [`8893be7`](https://github.com/riccardoperra/codeimage/commit/8893be7e73e7ff6ccbb94bfb18d0b285eb147172) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Add animation editing to the unified editor, with a resizable timeline,
  per-transition easing, repeated steps, preview editing and saved header modes.

- [#781](https://github.com/riccardoperra/codeimage/pull/781) [`eb0ad10`](https://github.com/riccardoperra/codeimage/commit/eb0ad10ac2943851de4c96ae56078aea814877b9) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Export code animations as GIF for READMEs and docs, with stable colours, merged holds, file-size estimates and MP4 fallback.

- [#766](https://github.com/riccardoperra/codeimage/pull/766) [`700dbb4`](https://github.com/riccardoperra/codeimage/commit/700dbb45844253a51337ca21dbec37bb83d5544e) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Export code animations as MP4 in the browser, with frame rate and size controls,
  progress, cancellation, secrets review and file sharing where supported.

- [#736](https://github.com/riccardoperra/codeimage/pull/736) [`22123f4`](https://github.com/riccardoperra/codeimage/commit/22123f42d4ce604896c5d292876616d037edb03b) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Adds an Animate panel to the editor. With two or more tabs, it plays the morph from one tab to the next in place of the editor frame, with the same keyframes the export renders. Steps follow the tabs and can be reordered, and each step's hold, the transition, the easing, and the frame rate are saved with the project.

- [#755](https://github.com/riccardoperra/codeimage/pull/755) [`a06e03b`](https://github.com/riccardoperra/codeimage/commit/a06e03b31c60082bba0104994c9e375d1e1a64a6) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Add a labelled keyboard shortcuts button to the desktop canvas and move footer links into Settings.
  Group Studio's Search, Settings, Experiments, and GitHub actions at the bottom of its rail.

- [#755](https://github.com/riccardoperra/codeimage/pull/755) [`10c1366`](https://github.com/riccardoperra/codeimage/commit/10c1366e69a4baff77d0dd1ffdc878ae36cf9d73) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Add a desktop header shortcut to Experiments and an Open experiments command.
  Offer a temporary What's new header entry that reopens the latest announcement without resetting seen or dismissed state.

- [#698](https://github.com/riccardoperra/codeimage/pull/698) [`746c072`](https://github.com/riccardoperra/codeimage/commit/746c0726fad17bfcbc8a8ebb2a6c7a51cb78930c) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Add undoable diff, highlight, and focus line marks to the web editor and image exports. Import unified diffs and Shiki annotations on paste, and persist marks with each project tab.

- [#693](https://github.com/riccardoperra/codeimage/pull/693) [`b71a02f`](https://github.com/riccardoperra/codeimage/commit/b71a02f6725ab1fc4d745908a9c256287c2e7ec4) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Add a Copy alt text button that copies the snippet's language, tab name, line range, and code for use as image alt text.

- [#731](https://github.com/riccardoperra/codeimage/pull/731) [`ca4c3b0`](https://github.com/riccardoperra/codeimage/commit/ca4c3b0ee3b117b2e0c532ac5863364de8dbb71b) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Add an optional Takumi export engine in Settings, with a persisted renderer flag and automatic dom-export fallback.

- [#695](https://github.com/riccardoperra/codeimage/pull/695) [`bca8d8f`](https://github.com/riccardoperra/codeimage/commit/bca8d8f32a62459e9245340b944d3b82b89fe745) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Detect possible secrets in the editor and before export. Add undoable document redaction, session-only Ignore actions, and a shared secret detector.

- [#729](https://github.com/riccardoperra/codeimage/pull/729) [`24a636d`](https://github.com/riccardoperra/codeimage/commit/24a636d8271c9d5a6d40122ebb2879bdb057401f) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Give the new editor's signature three styles (Minimal, Pill and Card), an optional platform icon, a Card avatar, three positions and ink that follows the background, all sized to the frame so they stay readable on social exports. Load the Card avatar from a public GitHub, Bluesky or Mastodon profile, or from an upload. Save up to three signatures per user, in the account or, for guests, in the browser, with one default for new snippets. Clicking the signature on the canvas opens its settings.

- [#696](https://github.com/riccardoperra/codeimage/pull/696) [`4f73ae6`](https://github.com/riccardoperra/codeimage/commit/4f73ae6a2a96069a26f8fe2e2d1171faceccdd5e) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Add exact social export sizes and an optional handle signature. Fit the whole code window inside each target, retain the existing watermark, and persist the target and signature in projects and presets.

- [`7009181`](https://github.com/riccardoperra/codeimage/commit/70091810b51427e3c0f2e98766e494a0b0a5299a) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Export one image per tab as a ZIP, or share all images together on supported devices.

- [#730](https://github.com/riccardoperra/codeimage/pull/730) [`9ee98a9`](https://github.com/riccardoperra/codeimage/commit/9ee98a9d63b7ce2a005926214ed869e1605ff267) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Add VSCode Dark 2026 and VSCode Light 2026 editor themes. Keep the original VSCode Dark colors under the VSCode Dark (classic) label.

- [#725](https://github.com/riccardoperra/codeimage/pull/725) [`b1a7171`](https://github.com/riccardoperra/codeimage/commit/b1a7171587d71c3d4f1b9bcca4b70f6acd3938c4) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Replace the changelog dialog with a new "What's new": a small card announces a release without blocking the editor, a dot marks the control where each new feature lives, and Settings keeps the archive.

- [#732](https://github.com/riccardoperra/codeimage/pull/732) [`1d7183c`](https://github.com/riccardoperra/codeimage/commit/1d7183c600530df80a3cd97753f063fdb0cbbe2b) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Add Card, Editor and Terminal window styles, an Accent wash surface, a theme-derived Hairline border and an Ambient frame suggestion. Persist surface choices in projects and presets, and expose generated keyword accents on built-in themes.

### Patch Changes

- [#786](https://github.com/riccardoperra/codeimage/pull/786) [`f524e26`](https://github.com/riccardoperra/codeimage/commit/f524e26cd5c7b228f3119d3374b1167fd71fcd46) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Export MP4 and GIF steps at their natural sizes on one canvas, without clipping or background seams when switching tabs or reloading the editor.

- [#741](https://github.com/riccardoperra/codeimage/pull/741) [`4ca1db5`](https://github.com/riccardoperra/codeimage/commit/4ca1db5491963c4b63bd8674e562f44dc71551ef) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Render the new editor's Card, Editor and Terminal windows, the wash surface, the hairline border and the Minimal, Pill and Card signatures in the CLI from the same frame component as the web export. Presets copied from the new UI keep their window and signature fields, and an avatar that cannot load draws initials.

  Embed variable-weight font faces in browser exports, and lay out SVG exports at the display's pixel ratio in every Blink browser, headless Chromium included.

- [#707](https://github.com/riccardoperra/codeimage/pull/707) [`caa0cd0`](https://github.com/riccardoperra/codeimage/commit/caa0cd0020b3772675dc999ad410ed3a72015ad0) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Compiles two code steps into one keyframed scene, so a later export can morph one tab into the next. Tokens that both steps keep slide to their new place, removed tokens fade out, and new tokens fade in.

  Plain Text tabs keep their blank lines in the static export. Before, a blank line in a tab without a language parser had no height, so the lines after it moved up.

- [#775](https://github.com/riccardoperra/codeimage/pull/775) [`7d43431`](https://github.com/riccardoperra/codeimage/commit/7d434310db34bd4fda93b3c2a2791fc437d4091d) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Keep the "New: Line marks" dot beside its line when the canvas moves. Before, opening a panel or moving the inspector could leave the dot over another control.

- [#702](https://github.com/riccardoperra/codeimage/pull/702) [`0eafcd5`](https://github.com/riccardoperra/codeimage/commit/0eafcd573594fdaabe86b8037b9ee5b971916082) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Render saved projects to PNG, JPEG, WebP, or SVG in Node with Takumi, without a browser. The renderer server-renders the export frame from the app's components and P1's static code view.

  Load remote SVG icons through a resource that also resolves during server rendering.

- [#736](https://github.com/riccardoperra/codeimage/pull/736) [`d3e7123`](https://github.com/riccardoperra/codeimage/commit/d3e7123e94fbe25d2849bb5e04ff52088d5c5518) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Esc closes a popover while a segmented control inside it has the focus, such as the colour picker on its Gradient, Color, Custom control.

- [#806](https://github.com/riccardoperra/codeimage/pull/806) [`fc75199`](https://github.com/riccardoperra/codeimage/commit/fc751995e5c2b6a06eba32bf6807c5c311e838d6) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Use Solid signals and callbacks for editor persistence, clipboard export, and local font access. Remove RxJS from the app and atomic-state package.

  The third value returned by atomic-state's `createStore` exposes a `snapshot()` accessor. Use a Solid effect to observe committed snapshots. The observable adapters and the experimental RxJS effect API have been removed.

- [`d22b637`](https://github.com/riccardoperra/codeimage/commit/d22b637b114723ad5f3e1c8fc75fced3be457561) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Exports render from a static view of the snippet instead of a hidden second editor, so every line is exported and editing no longer leaves timers running. Line numbers sit on the same baseline as the code.

- [#731](https://github.com/riccardoperra/codeimage/pull/731) [`a54ec86`](https://github.com/riccardoperra/codeimage/commit/a54ec861f4c7adff1daade90d117fdda5cee88d9) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Connect the Takumi renderer preference to the new editor, keep social export scale summaries accurate, and load the font faces used by exported signatures.
- Updated dependencies [[`8893be7`](https://github.com/riccardoperra/codeimage/commit/8893be7e73e7ff6ccbb94bfb18d0b285eb147172), [`22123f4`](https://github.com/riccardoperra/codeimage/commit/22123f42d4ce604896c5d292876616d037edb03b), [`081ade6`](https://github.com/riccardoperra/codeimage/commit/081ade68ed2aff7f2bbd15eb6fee2161dc18bae6), [`82f9d8e`](https://github.com/riccardoperra/codeimage/commit/82f9d8ecac523c8f5de44b0d5000e9cefd225e9f), [`4ca1db5`](https://github.com/riccardoperra/codeimage/commit/4ca1db5491963c4b63bd8674e562f44dc71551ef), [`ca114da`](https://github.com/riccardoperra/codeimage/commit/ca114dafddc614c54185e45c68bbec09ffd6121e), [`746c072`](https://github.com/riccardoperra/codeimage/commit/746c0726fad17bfcbc8a8ebb2a6c7a51cb78930c), [`612d52d`](https://github.com/riccardoperra/codeimage/commit/612d52dcb9b5c9bcde331239b6219f898cf7a6fb), [`6c77052`](https://github.com/riccardoperra/codeimage/commit/6c770522498310d34b59dacddd8b63bef5869134), [`b2a3630`](https://github.com/riccardoperra/codeimage/commit/b2a3630d5b252af37d03ceb1ae900b6f3b32c220), [`b7b9477`](https://github.com/riccardoperra/codeimage/commit/b7b9477c1779c3fc7f67518ac3279fbd550da49d), [`bca8d8f`](https://github.com/riccardoperra/codeimage/commit/bca8d8f32a62459e9245340b944d3b82b89fe745), [`0eafcd5`](https://github.com/riccardoperra/codeimage/commit/0eafcd573594fdaabe86b8037b9ee5b971916082), [`24a636d`](https://github.com/riccardoperra/codeimage/commit/24a636d8271c9d5a6d40122ebb2879bdb057401f), [`4f73ae6`](https://github.com/riccardoperra/codeimage/commit/4f73ae6a2a96069a26f8fe2e2d1171faceccdd5e), [`ec23c50`](https://github.com/riccardoperra/codeimage/commit/ec23c503ba508f697c20f70d7ee4e43c52d632bf), [`9ee98a9`](https://github.com/riccardoperra/codeimage/commit/9ee98a9d63b7ce2a005926214ed869e1605ff267), [`1d7183c`](https://github.com/riccardoperra/codeimage/commit/1d7183c600530df80a3cd97753f063fdb0cbbe2b)]:
  - @codeimage/api@0.7.0
  - @codeimage/prisma-models@0.1.1
  - @codeimage/config@10.1.0
  - @codeimage/render@0.2.0
  - @codeimage/dom-export@1.12.1
  - @codeimage/secrets@0.2.0
  - @codeimage/ui@0.11.1
  - @codeimage/highlight@0.13.0

## 1.10.0

### Minor Changes

- [#685](https://github.com/riccardoperra/codeimage/pull/685) [`22b1ca8`](https://github.com/riccardoperra/codeimage/commit/22b1ca841bc709909818164323f7bf59733938ff) Thanks [@riccardoperra](https://github.com/riccardoperra)! - [#685](https://github.com/riccardoperra/codeimage/issues/685) Refactor codebase to use latest stack

  CodeImage tech stack will be upgraded with latest modern versions
  - General workspace upgrades
  - [x] Eslint -> Oxlint
  - [x] Prettier -> Oxlint
  - [x] pnpm 6 -> pnpm 10
  - @codeimage/app
  - [x] Vite 5.4 -> Vite 8
  - [x] Solid 1.6 -> 1.9
  - @codeimage/api
  - [x] Fastify 4.18.0 -> 5.8.2
  - [x] Prisma 4.15 -> 7.5.0 https://github.com/riccardoperra/codeimage/pull/688
  - [x] TypeScript 5.3 -> 6.0.2 https://github.com/riccardoperra/codeimage/pull/687
  - [x] Tsup -> Tsdown
  - [x] Vitest 0.31.4 -> 4.1.0
  - codeimage/website
  - [x] solid-start 0.2.26 -> TanStack Start (SSG)
  - [x] Vite 3.2 -> Vite 8
  - @codeimage/{config,locale,atomic-state,highlight}
  - [x] Vite 3.2 -> Vite 8
  - [x] Vitest 0.26.2 -> 4.1.0
  - [x] TypeScript 5.3.2 -> 6.0.2
  - [x] Rollup 2.79.2 -> tsdown
  - [x] prettier 2.8 -> prettier 3.8 (application logic for code formatting into canvas)
  - @codeimage/ui
  - [x] Vite 3.2.5 -> Vite 8
  - [x] Rollup 2.79 -> 4.60.0
  - [x] vanilla-extract latest versions

### Patch Changes

- [#685](https://github.com/riccardoperra/codeimage/pull/685) [`0a6bbf9`](https://github.com/riccardoperra/codeimage/commit/0a6bbf97a1692e73daa51449a76ae32388ffcbaa) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Update to TypeScript 6.0

- Updated dependencies [[`22b1ca8`](https://github.com/riccardoperra/codeimage/commit/22b1ca841bc709909818164323f7bf59733938ff), [`0a6bbf9`](https://github.com/riccardoperra/codeimage/commit/0a6bbf97a1692e73daa51449a76ae32388ffcbaa), [`9d17f94`](https://github.com/riccardoperra/codeimage/commit/9d17f945b8074dab4bb172106f5478122a90458a)]:
  - @codeimage/prisma-models@0.1.0
  - @codeimage/atomic-state@1.1.0
  - @codeimage/dom-export@1.12.0
  - @codeimage/highlight@0.12.0
  - @codeimage/config@10.0.0
  - @codeimage/locale@0.8.0
  - @codeimage/ui@0.11.0
  - @codeimage/api@0.6.0

## 1.9.1

### Patch Changes

- Updated dependencies [[`d0d069fd`](https://github.com/riccardoperra/codeimage/commit/d0d069fd029ccab53c6b4d4950dc1605e67aabbb)]:
  - @codeimage/config@9.0.4

## 1.9.0

### Minor Changes

- [#669](https://github.com/riccardoperra/codeimage/pull/669) [`220c4ae2`](https://github.com/riccardoperra/codeimage/commit/220c4ae22b6ce3ad7f602172347fc83b633b55e4) Thanks [@riccardoperra](https://github.com/riccardoperra)! - allow to display only active tab while exporting image

## 1.8.5

### Patch Changes

- [#665](https://github.com/riccardoperra/codeimage/pull/665) [`a9ad3dd9`](https://github.com/riccardoperra/codeimage/commit/a9ad3dd9af03b68684003c9af3957446c6149659) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix: fix xcode theme id in theme registry

## 1.8.4

### Patch Changes

- [`c4a4c2d3`](https://github.com/riccardoperra/codeimage/commit/c4a4c2d39bead95a64dff82b5dd28d6533444192) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Add new fonts

## 1.8.3

### Patch Changes

- [#650](https://github.com/riccardoperra/codeimage/pull/650) [`4ed8ff18`](https://github.com/riccardoperra/codeimage/commit/4ed8ff18c8759c762ac02b4d0196aaa695610157) Thanks [@EndBug](https://github.com/EndBug)! - fix: fix spelling of GitHub

- Updated dependencies [[`439c8541`](https://github.com/riccardoperra/codeimage/commit/439c854188c0b6612241d9f86b07b92c7e6f479c), [`4ed8ff18`](https://github.com/riccardoperra/codeimage/commit/4ed8ff18c8759c762ac02b4d0196aaa695610157), [`439c8541`](https://github.com/riccardoperra/codeimage/commit/439c854188c0b6612241d9f86b07b92c7e6f479c)]:
  - @codeimage/ui@0.10.6
  - @codeimage/highlight@0.11.1
  - @codeimage/config@9.0.3

## 1.8.2

### Patch Changes

- Updated dependencies [[`9bc923d7`](https://github.com/riccardoperra/codeimage/commit/9bc923d7bbfc6e41ae3aa5a3b034e731d1107ea4)]:
  - @codeimage/config@9.0.2

## 1.8.1

### Patch Changes

- Updated dependencies [[`e5a3ec31`](https://github.com/riccardoperra/codeimage/commit/e5a3ec31547650031536980545475b4d3e27906b)]:
  - @codeimage/config@9.0.1

## 1.8.0

### Minor Changes

- [#647](https://github.com/riccardoperra/codeimage/pull/647) [`db76eb05`](https://github.com/riccardoperra/codeimage/commit/db76eb0564534953ed3c05d1daadfc680d8277ae) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Update @codeui dependency, update vite/rollup and infra deps

### Patch Changes

- Updated dependencies [[`db76eb05`](https://github.com/riccardoperra/codeimage/commit/db76eb0564534953ed3c05d1daadfc680d8277ae)]:
  - @codeimage/highlight@0.11.0
  - @codeimage/locale@0.7.0
  - @codeimage/api@0.5.0
  - @codeimage/config@9.0.0
  - @codeimage/ui@0.10.5

## 1.7.2

### Patch Changes

- Updated dependencies [[`581ee890`](https://github.com/riccardoperra/codeimage/commit/581ee8905775d0a0d37cf1077a89b925afa29f16)]:
  - @codeimage/config@8.2.8

## 1.7.1

### Patch Changes

- Updated dependencies [[`5bb5f2a8`](https://github.com/riccardoperra/codeimage/commit/5bb5f2a824e69d7cd3d9c2616eaed2409dce5626)]:
  - @codeimage/highlight@0.10.10
  - @codeimage/config@8.2.7

## 1.7.0

### Minor Changes

- [#637](https://github.com/riccardoperra/codeimage/pull/637) [`06f6e624`](https://github.com/riccardoperra/codeimage/commit/06f6e624e2510e585ca5ce0cce79b794eb0f81dd) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Add shareable presets

## 1.6.2

### Patch Changes

- Updated dependencies [[`7f715bd2`](https://github.com/riccardoperra/codeimage/commit/7f715bd2db3424503702a1156d69dbf1fbfeb10c)]:
  - @codeimage/dom-export@1.11.5

## 1.6.1

### Patch Changes

- [#631](https://github.com/riccardoperra/codeimage/pull/631) [`d8b472a2`](https://github.com/riccardoperra/codeimage/commit/d8b472a2a3ddc1fd113d89688d045755046ee8b0) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: add support for go lang

- Updated dependencies [[`d8b472a2`](https://github.com/riccardoperra/codeimage/commit/d8b472a2a3ddc1fd113d89688d045755046ee8b0)]:
  - @codeimage/api@0.4.1
  - @codeimage/atomic-state@1.0.1
  - @codeimage/config@8.2.6
  - @codeimage/dom-export@1.11.4
  - @codeimage/highlight@0.10.9
  - @codeimage/ui@0.10.4
  - @codeimage/vanilla-extract@0.2.1

## 1.6.0

### Minor Changes

- [#611](https://github.com/riccardoperra/codeimage/pull/611) [`e94e8a2d`](https://github.com/riccardoperra/codeimage/commit/e94e8a2d5ec01cddd7593c837bf59f55b8a4e231) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat(app,api) add new border type glass option

- [#624](https://github.com/riccardoperra/codeimage/pull/624) [`9e537bcd`](https://github.com/riccardoperra/codeimage/commit/9e537bcdf92ffaf43eb5e38f5f7fb578eaef9709) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat(app,api): add line number start option

- [#625](https://github.com/riccardoperra/codeimage/pull/625) [`4d27d146`](https://github.com/riccardoperra/codeimage/commit/4d27d1468451ee36a64613a03a167ed607aee0ba) Thanks [@SarjuHansaliya](https://github.com/SarjuHansaliya)! - feat: allow zero padding

### Patch Changes

- Updated dependencies [[`e94e8a2d`](https://github.com/riccardoperra/codeimage/commit/e94e8a2d5ec01cddd7593c837bf59f55b8a4e231), [`9e537bcd`](https://github.com/riccardoperra/codeimage/commit/9e537bcdf92ffaf43eb5e38f5f7fb578eaef9709)]:
  - @codeimage/api@0.4.0

## 1.5.1

### Patch Changes

- [#620](https://github.com/riccardoperra/codeimage/pull/620) [`8046d566`](https://github.com/riccardoperra/codeimage/commit/8046d566b2e9542a8d0c6d66c156afd396713746) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: update umami

- Updated dependencies [[`1f9e5788`](https://github.com/riccardoperra/codeimage/commit/1f9e5788e1a011542f850d2abd35f12201a19b8b)]:
  - @codeimage/config@8.2.5

## 1.5.0

### Minor Changes

- [#591](https://github.com/riccardoperra/codeimage/pull/591) [`f4142d81`](https://github.com/riccardoperra/codeimage/commit/f4142d818b033b3e3da5b6174bc54604db7f6e29) Thanks [@riccardoperra](https://github.com/riccardoperra)! - add new editor frame themes

- [`13655b16`](https://github.com/riccardoperra/codeimage/commit/13655b1673d56464d56f30997b184de1d64e850a) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: implement local system font picker for theme builder #576

### Patch Changes

- [#605](https://github.com/riccardoperra/codeimage/pull/605) [`2395a2c7`](https://github.com/riccardoperra/codeimage/commit/2395a2c7f12385c30ff8d36b012e5c61f75a1882) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: refactor combobox with kobalte

- [#596](https://github.com/riccardoperra/codeimage/pull/596) [`ce94a3f1`](https://github.com/riccardoperra/codeimage/commit/ce94a3f17fffdd0e2e758f666a248e0217f3bce1) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix: add inter font on node export result

- [#604](https://github.com/riccardoperra/codeimage/pull/604) [`e4f58de5`](https://github.com/riccardoperra/codeimage/commit/e4f58de5bf87823849ffe3585d1a1b6024bee3b5) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix: add default font weight for local system fonts if not found

- [#589](https://github.com/riccardoperra/codeimage/pull/589) [`953a0811`](https://github.com/riccardoperra/codeimage/commit/953a081191928079fe92efaa6c37de9a7f889a7c) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: add xcode light/dark theme

- [`95548187`](https://github.com/riccardoperra/codeimage/commit/955481875ee1318e518f533ff379e9bc623d8059) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix CodeImage logo on light mode

- [#599](https://github.com/riccardoperra/codeimage/pull/599) [`eaaf8a3e`](https://github.com/riccardoperra/codeimage/commit/eaaf8a3e412e2b14241a7bb082b2207d02d58e5a) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: add in-app changelog and feature flag versions

- Updated dependencies [[`779c8813`](https://github.com/riccardoperra/codeimage/commit/779c8813627a45102f04d39fdeea42d0b869082c), [`ce94a3f1`](https://github.com/riccardoperra/codeimage/commit/ce94a3f17fffdd0e2e758f666a248e0217f3bce1), [`dc55fe03`](https://github.com/riccardoperra/codeimage/commit/dc55fe0355f8cc37a62af142e74b88bbe2266746), [`953a0811`](https://github.com/riccardoperra/codeimage/commit/953a081191928079fe92efaa6c37de9a7f889a7c)]:
  - @codeimage/api@0.3.2
  - @codeimage/dom-export@1.11.3
  - @codeimage/highlight@0.10.8
  - @codeimage/config@8.2.4

## 1.4.4

### Patch Changes

- [`88b1da23`](https://github.com/riccardoperra/codeimage/commit/88b1da2327e76cb785de352e98d124b55b523328) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Add segmented ui from @codeui/kit

## 1.4.3

### Patch Changes

- [#570](https://github.com/riccardoperra/codeimage/pull/570) [`c43b882a`](https://github.com/riccardoperra/codeimage/commit/c43b882aff469b7f3dce92964a593a6194058362) Thanks [@riccardoperra](https://github.com/riccardoperra)! - add Fleet theme

- Updated dependencies [[`c43b882a`](https://github.com/riccardoperra/codeimage/commit/c43b882aff469b7f3dce92964a593a6194058362)]:
  - @codeimage/highlight@0.10.7
  - @codeimage/config@8.2.3

## 1.4.2

### Patch Changes

- [#560](https://github.com/riccardoperra/codeimage/pull/560) [`b0bb4c73`](https://github.com/riccardoperra/codeimage/commit/b0bb4c739f3d800007725c3314bebd549019f5fc) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Export with rounded corners

- [#560](https://github.com/riccardoperra/codeimage/pull/560) [`cbb04b7c`](https://github.com/riccardoperra/codeimage/commit/cbb04b7c0504ca5b32d1dd59f9273c70a4265bd3) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: customize formatter

- [#560](https://github.com/riccardoperra/codeimage/pull/560) [`825077b9`](https://github.com/riccardoperra/codeimage/commit/825077b92172dcb0679b41a3a644402fa368bdbd) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: sidebar animations

- Updated dependencies [[`b0bb4c73`](https://github.com/riccardoperra/codeimage/commit/b0bb4c739f3d800007725c3314bebd549019f5fc), [`cbb04b7c`](https://github.com/riccardoperra/codeimage/commit/cbb04b7c0504ca5b32d1dd59f9273c70a4265bd3)]:
  - @codeimage/api@0.3.1
  - @codeimage/config@8.2.2

## 1.4.1

### Patch Changes

- [#549](https://github.com/riccardoperra/codeimage/pull/549) [`faa59d2b`](https://github.com/riccardoperra/codeimage/commit/faa59d2bf61f054c3697d0072c9daed6e454cb15) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: optional format on paste event

- Updated dependencies [[`faa59d2b`](https://github.com/riccardoperra/codeimage/commit/faa59d2bf61f054c3697d0072c9daed6e454cb15), [`a6e4cad9`](https://github.com/riccardoperra/codeimage/commit/a6e4cad9b8e7a56fb522f7191d5674d47d84f39e)]:
  - @codeimage/ui@0.10.3
  - @codeimage/config@8.2.1
  - @codeimage/highlight@0.10.6

## 1.4.0

### Minor Changes

- [#493](https://github.com/riccardoperra/codeimage/pull/493) [`d639a547`](https://github.com/riccardoperra/codeimage/commit/d639a547db0b0fa0286ff5318244deab2428cff9) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Presets support

- [#534](https://github.com/riccardoperra/codeimage/pull/534) [`09d36e2c`](https://github.com/riccardoperra/codeimage/commit/09d36e2c70bb1846f23d0c721c0b7f3fe20308a5) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: aspect ratio

- [#493](https://github.com/riccardoperra/codeimage/pull/493) [`d639a547`](https://github.com/riccardoperra/codeimage/commit/d639a547db0b0fa0286ff5318244deab2428cff9) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Kobalte integration

- [#493](https://github.com/riccardoperra/codeimage/pull/493) [`2ac53a74`](https://github.com/riccardoperra/codeimage/commit/2ac53a748d38f9c5805037296c5008d23b4571dc) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: refactor UI with codeui

- [#527](https://github.com/riccardoperra/codeimage/pull/527) [`93376abb`](https://github.com/riccardoperra/codeimage/commit/93376abbc3c4fa32edd7927062a892a06d3fe410) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: custom background image

- [#510](https://github.com/riccardoperra/codeimage/pull/510) [`e38b990d`](https://github.com/riccardoperra/codeimage/commit/e38b990dfb1edcbc7ff4dd559a444eff05ecc277) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: customizable export options

### Patch Changes

- [#533](https://github.com/riccardoperra/codeimage/pull/533) [`15312cd5`](https://github.com/riccardoperra/codeimage/commit/15312cd5e03b7890d80a29fbe073af832d499d9d) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix(app): canvas export image content is not rendered if it's higher than viewport

- Updated dependencies [[`15312cd5`](https://github.com/riccardoperra/codeimage/commit/15312cd5e03b7890d80a29fbe073af832d499d9d), [`09d36e2c`](https://github.com/riccardoperra/codeimage/commit/09d36e2c70bb1846f23d0c721c0b7f3fe20308a5), [`d639a547`](https://github.com/riccardoperra/codeimage/commit/d639a547db0b0fa0286ff5318244deab2428cff9), [`b7951610`](https://github.com/riccardoperra/codeimage/commit/b79516107805a9f6b2de1fe88f5cd0cf52999284), [`2a85dec7`](https://github.com/riccardoperra/codeimage/commit/2a85dec7f748cbdffb770769b0989b3acc712365), [`93376abb`](https://github.com/riccardoperra/codeimage/commit/93376abbc3c4fa32edd7927062a892a06d3fe410), [`e38b990d`](https://github.com/riccardoperra/codeimage/commit/e38b990dfb1edcbc7ff4dd559a444eff05ecc277)]:
  - @codeimage/dom-export@1.11.2
  - @codeimage/config@8.2.0
  - @codeimage/api@0.3.0
  - @codeimage/ui@0.10.2
  - @codeimage/highlight@0.10.6

## 1.3.1

### Patch Changes

- [#488](https://github.com/riccardoperra/codeimage/pull/488) [`dc6b66ae`](https://github.com/riccardoperra/codeimage/commit/dc6b66aeeae6f14f72b6a60958c7da145128a42f) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat(app,config): sort editor language by featured property and alphabetically

- Updated dependencies [[`dc6b66ae`](https://github.com/riccardoperra/codeimage/commit/dc6b66aeeae6f14f72b6a60958c7da145128a42f)]:
  - @codeimage/config@8.1.4

## 1.3.0

### Minor Changes

- [#486](https://github.com/riccardoperra/codeimage/pull/486) [`f5df888f`](https://github.com/riccardoperra/codeimage/commit/f5df888f031b416e0db62863218f2aeb512766c8) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat(app/api): allow to disable ligatures in fonts #483

### Patch Changes

- Updated dependencies [[`f5df888f`](https://github.com/riccardoperra/codeimage/commit/f5df888f031b416e0db62863218f2aeb512766c8)]:
  - @codeimage/api@0.2.0

## 1.2.0

### Minor Changes

- [#477](https://github.com/riccardoperra/codeimage/pull/477) [`782acf64`](https://github.com/riccardoperra/codeimage/commit/782acf647927359973407bf7262d7b614a8a3ede) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat(app): change syntax highlight with locked bg

### Patch Changes

- Updated dependencies [[`ff6dfdcd`](https://github.com/riccardoperra/codeimage/commit/ff6dfdcd71e524d681895fb6554bf9500b1e1957)]:
  - @codeimage/ui@0.10.1
  - @codeimage/highlight@0.10.6

## 1.1.8

### Patch Changes

- [#474](https://github.com/riccardoperra/codeimage/pull/474) [`34be9c47`](https://github.com/riccardoperra/codeimage/commit/34be9c47209bbd66baec9d193e950cf6285ece23) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix(app): fix editor state options persistence after refresh

## 1.1.7

### Patch Changes

- Updated dependencies [[`a2abb3d7`](https://github.com/riccardoperra/codeimage/commit/a2abb3d7c824fa4acf10ff024d462d127c90615f)]:
  - @codeimage/config@8.1.3

## 1.1.6

### Patch Changes

- [`3f810245`](https://github.com/riccardoperra/codeimage/commit/3f8102455a52cf15d6481c5a037c8015eb4ec042) Thanks [@riccardoperra](https://github.com/riccardoperra)! - add auto day/night mode #460

## 1.1.5

### Patch Changes

- [#458](https://github.com/riccardoperra/codeimage/pull/458) [`02564b11`](https://github.com/riccardoperra/codeimage/commit/02564b1148b0496b08f93777bece24771423b524) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Update README.md / fix H uncapitalized letter on GitHub labels

## 1.1.4

### Patch Changes

- Updated dependencies [[`0730775f`](https://github.com/riccardoperra/codeimage/commit/0730775fbcf1afe457a0e72cbde3098291df4641)]:
  - @codeimage/config@8.1.2

## 1.1.3

### Patch Changes

- [#450](https://github.com/riccardoperra/codeimage/pull/450) [`f57497fc`](https://github.com/riccardoperra/codeimage/commit/f57497fce4d1aeea72d2e55e0261acbf6a4744dc) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat(app/highlight): add github dark dimmed theme

- Updated dependencies [[`f57497fc`](https://github.com/riccardoperra/codeimage/commit/f57497fce4d1aeea72d2e55e0261acbf6a4744dc)]:
  - @codeimage/highlight@0.10.6
  - @codeimage/config@8.1.1

## 1.1.2

### Patch Changes

- [#447](https://github.com/riccardoperra/codeimage/pull/447) [`7cfdbc2b`](https://github.com/riccardoperra/codeimage/commit/7cfdbc2bad2d285e57700cbbd4778308da593d3e) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix(app): remove login auto-redirect on api that does not require authentication

- Updated dependencies [[`eddbed7f`](https://github.com/riccardoperra/codeimage/commit/eddbed7f6d2d1e89e7d2ec37a9718a80a3045096)]:
  - @codeimage/dom-export@1.11.1

## 1.1.1

### Patch Changes

- [#443](https://github.com/riccardoperra/codeimage/pull/443) [`097c0201`](https://github.com/riccardoperra/codeimage/commit/097c02013a5f2f84f97fe7f853a204508de9998d) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix(app): change file extension on language change

## 1.1.0

### Minor Changes

- [`513c6aa6`](https://github.com/riccardoperra/codeimage/commit/513c6aa66356ef43d96cdd18906b13bf5d8218da) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Add action toolbar and randomize, copy to clipboard and prettier format actions

### Patch Changes

- [#438](https://github.com/riccardoperra/codeimage/pull/438) [`7f41e9d8`](https://github.com/riccardoperra/codeimage/commit/7f41e9d85a38de540f1cd23f763bf22d73c93812) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: refactor state management

- Updated dependencies [[`7f41e9d8`](https://github.com/riccardoperra/codeimage/commit/7f41e9d85a38de540f1cd23f763bf22d73c93812), [`513c6aa6`](https://github.com/riccardoperra/codeimage/commit/513c6aa66356ef43d96cdd18906b13bf5d8218da), [`513c6aa6`](https://github.com/riccardoperra/codeimage/commit/513c6aa66356ef43d96cdd18906b13bf5d8218da)]:
  - @codeimage/atomic-state@1.0.0
  - @codeimage/ui@0.10.0
  - @codeimage/config@8.1.0
  - @codeimage/highlight@0.10.5

## 1.0.10

### Patch Changes

- [#433](https://github.com/riccardoperra/codeimage/pull/433) [`25c4fdf4`](https://github.com/riccardoperra/codeimage/commit/25c4fdf4560282bb1769fd14cbc7a5b5301855fd) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Enable `experimental_optimizeFontLoading` for svg export

- Updated dependencies [[`52d3cab6`](https://github.com/riccardoperra/codeimage/commit/52d3cab6a9ff446287380229fd7dfd0eb4c4afef), [`25c4fdf4`](https://github.com/riccardoperra/codeimage/commit/25c4fdf4560282bb1769fd14cbc7a5b5301855fd), [`f38633d4`](https://github.com/riccardoperra/codeimage/commit/f38633d4ae89bae1c3a40bdedf4b8fb94adde689)]:
  - @codeimage/highlight@0.10.5
  - @codeimage/dom-export@1.11.0
  - @codeimage/api@0.1.1
  - @codeimage/config@8.0.7

## 1.0.9

### Patch Changes

- [#429](https://github.com/riccardoperra/codeimage/pull/429) [`1b042f82`](https://github.com/riccardoperra/codeimage/commit/1b042f82f2798b7d23936235e93811e69a3fce1b) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat(app/config): vue highlighting support

- Updated dependencies [[`1b042f82`](https://github.com/riccardoperra/codeimage/commit/1b042f82f2798b7d23936235e93811e69a3fce1b)]:
  - @codeimage/config@8.0.6

## 1.0.8

### Patch Changes

- [#427](https://github.com/riccardoperra/codeimage/pull/427) [`716d7ee0`](https://github.com/riccardoperra/codeimage/commit/716d7ee06f73112d6bdad640382950827235ed49) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix: umami is not defined for some browsers

## 1.0.7

### Patch Changes

- [#425](https://github.com/riccardoperra/codeimage/pull/425) [`ca74f973`](https://github.com/riccardoperra/codeimage/commit/ca74f97310ae3bc0db54719ee414fed108888cdc) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix: fix set shadow none value

## 1.0.6

### Patch Changes

- [#421](https://github.com/riccardoperra/codeimage/pull/421) [`87e2f7e`](https://github.com/riccardoperra/codeimage/commit/87e2f7e0b67bef02bb0ca8080670857aea358d4f) Thanks [@max-programming](https://github.com/max-programming)! - feat: added Cascadia Code font

## 1.0.5

### Patch Changes

- [#417](https://github.com/riccardoperra/codeimage/pull/417) [`1939b60`](https://github.com/riccardoperra/codeimage/commit/1939b60ad6dc1646f84ba80d2f9395c0f181235b) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix(app): fix light mode

## 1.0.4

### Patch Changes

- Updated dependencies [[`5822f2b`](https://github.com/riccardoperra/codeimage/commit/5822f2bdb309ef1897a03d9aaea3bb2efeec7f15), [`21746dc`](https://github.com/riccardoperra/codeimage/commit/21746dca2034ec0c357b9262d30e6fb2769d47da), [`5822f2b`](https://github.com/riccardoperra/codeimage/commit/5822f2bdb309ef1897a03d9aaea3bb2efeec7f15)]:
  - @codeimage/vanilla-extract@0.2.0
  - @codeimage/ui@0.9.2
  - @codeimage/highlight@0.10.4

## 1.0.3

### Patch Changes

- [#390](https://github.com/riccardoperra/codeimage/pull/390) [`ba3389a`](https://github.com/riccardoperra/codeimage/commit/ba3389a635ba8a5dae619ca59b38b48f2cb7a768) Thanks [@riccardoperra](https://github.com/riccardoperra)! - update dependencies

- Updated dependencies [[`ba3389a`](https://github.com/riccardoperra/codeimage/commit/ba3389a635ba8a5dae619ca59b38b48f2cb7a768)]:
  - @codeimage/config@8.0.5
  - @codeimage/highlight@0.10.4
  - @codeimage/locale@0.6.2
  - @codeimage/ui@0.9.1
  - @codeimage/vanilla-extract@0.1.2

## 1.0.2

### Patch Changes

- [#396](https://github.com/riccardoperra/codeimage/pull/396) [`c4b24b1`](https://github.com/riccardoperra/codeimage/commit/c4b24b1556c72cf98602c109d0230cbb5989509e) Thanks [@riccardoperra](https://github.com/riccardoperra)! - update auth0 to 2.0.0

- Updated dependencies [[`c6f16a1`](https://github.com/riccardoperra/codeimage/commit/c6f16a132d2358cc3c852e566b77c71b42644bd2)]:
  - @codeimage/config@8.0.4

## 1.0.1

### Patch Changes

- [`90c095c`](https://github.com/riccardoperra/codeimage/commit/90c095c023f6b59ad9310a60ff78be0f74b91dff) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix: fix @codeimage/ui light theme injection

## 1.0.0

### Major Changes

- [#327](https://github.com/riccardoperra/codeimage/pull/327) [`3b0f791`](https://github.com/riccardoperra/codeimage/commit/3b0f791b420450d4276c9cf56e8448446c8c0774) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Projects, backend integration

### Patch Changes

- [#327](https://github.com/riccardoperra/codeimage/pull/327) [`f20624fe`](https://github.com/riccardoperra/codeimage/commit/f20624fe0714fe2b56659df7b8c91f6a51c7187b) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: add icon button

- [#327](https://github.com/riccardoperra/codeimage/pull/327) [`2580cd60`](https://github.com/riccardoperra/codeimage/commit/2580cd606b1bf76880289e96537bc9c41658a2a9) Thanks [@riccardoperra](https://github.com/riccardoperra)! - add read-only editor and clone action

- Updated dependencies [[`15e6f54`](https://github.com/riccardoperra/codeimage/commit/15e6f541210f41b30bb865658a8b0cbc983b2138), [`66f2be82`](https://github.com/riccardoperra/codeimage/commit/66f2be829972a68c2ed115433451e049c4885ccc), [`4f95ff1`](https://github.com/riccardoperra/codeimage/commit/4f95ff171db0bb23b6f7d1ad48745f6b16d8889d), [`30191c4`](https://github.com/riccardoperra/codeimage/commit/30191c4e982e6a241a98a435a0c07579d2c683e2), [`f20624fe`](https://github.com/riccardoperra/codeimage/commit/f20624fe0714fe2b56659df7b8c91f6a51c7187b), [`5c12f011`](https://github.com/riccardoperra/codeimage/commit/5c12f0111adf64900098ecf5e17b0896d1d3a8aa), [`83ed47f2`](https://github.com/riccardoperra/codeimage/commit/83ed47f2a5b1442816a4b6a0543e93a88f065053), [`f726e577`](https://github.com/riccardoperra/codeimage/commit/f726e57737a2af16577885cbb9c58e9fc6c1bcf8), [`6a976a6`](https://github.com/riccardoperra/codeimage/commit/6a976a6ecd3725ca6190ecea1ae1513c4c61b6a6), [`2580cd60`](https://github.com/riccardoperra/codeimage/commit/2580cd606b1bf76880289e96537bc9c41658a2a9), [`5f2b70bb`](https://github.com/riccardoperra/codeimage/commit/5f2b70bbcf1eda4486705b98304d289f5eaec142), [`cea84890`](https://github.com/riccardoperra/codeimage/commit/cea84890f406f1fc8d5bf51e1f48d1148270c829)]:
  - @codeimage/highlight@0.10.3
  - @codeimage/vanilla-extract@0.1.1
  - @codeimage/ui@0.10.0
  - @codeimage/api@0.1.0
  - @codeimage/config@8.0.3

## 0.21.4

### Patch Changes

- Updated dependencies [[`f317d34`](https://github.com/riccardoperra/codeimage/commit/f317d341c3ca87a2b197d7a5a34041a2f5bcbdbd)]:
  - @codeimage/dom-export@1.10.1

## 0.21.3

### Patch Changes

- [#331](https://github.com/riccardoperra/codeimage/pull/331) [`1c079d0`](https://github.com/riccardoperra/codeimage/commit/1c079d035ff612b09e61dedeb180d8b6dab38f21) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix(app): #330 loading indicator when exporting as image

- Updated dependencies [[`1c079d0`](https://github.com/riccardoperra/codeimage/commit/1c079d035ff612b09e61dedeb180d8b6dab38f21)]:
  - @codeimage/ui@0.9.0

## 0.21.2

### Patch Changes

- [#302](https://github.com/riccardoperra/codeimage/pull/302) [`01cc5fd`](https://github.com/riccardoperra/codeimage/commit/01cc5fd0886ec14d3ef07d7f965a6bcbfed25bdc) Thanks [@Kalmarv](https://github.com/Kalmarv)! - feat(highlight): add poimandres theme

- Updated dependencies [[`01cc5fd`](https://github.com/riccardoperra/codeimage/commit/01cc5fd0886ec14d3ef07d7f965a6bcbfed25bdc)]:
  - @codeimage/highlight@0.10.2
  - @codeimage/config@8.0.2

## 0.21.1

### Patch Changes

- [#298](https://github.com/riccardoperra/codeimage/pull/298) [`ac93b10`](https://github.com/riccardoperra/codeimage/commit/ac93b10887d52648a68a57e72ba6a1e427494c55) Thanks [@riccardoperra](https://github.com/riccardoperra)! - update dependencies and solid-codemirror to 2.0.0

- Updated dependencies [[`ac93b10`](https://github.com/riccardoperra/codeimage/commit/ac93b10887d52648a68a57e72ba6a1e427494c55)]:
  - @codeimage/config@8.0.1
  - @codeimage/highlight@0.10.1
  - @codeimage/locale@0.6.1
  - @codeimage/ui@0.8.2

## 0.21.0

### Minor Changes

- [#293](https://github.com/riccardoperra/codeimage/pull/293) [`05b9b94`](https://github.com/riccardoperra/codeimage/commit/05b9b941edd70d60aef49dc1b86fcef531a0f968) Thanks [@hackpirodev](https://github.com/hackpirodev)! - added new language: Spanish

* [`978c3b3`](https://github.com/riccardoperra/codeimage/commit/978c3b3a964d4b4691433be30fbea8072648dc43) Thanks [@hackpirodev](https://github.com/hackpirodev)! - feat(app): add new control on sidebar to change terminal's shadow

### Patch Changes

- [#295](https://github.com/riccardoperra/codeimage/pull/295) [`96960d5`](https://github.com/riccardoperra/codeimage/commit/96960d5c4f6b6bf67b0bbb78a577402304a84f8b) Thanks [@hackpirodev](https://github.com/hackpirodev)! - added shadow singular property on i18n

* [#290](https://github.com/riccardoperra/codeimage/pull/290) [`fe9275d`](https://github.com/riccardoperra/codeimage/commit/fe9275da4b42fc85a50ee53a64c1cced10111843) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix(app): fix shadow store initial value when selected item doesn't match

- [#288](https://github.com/riccardoperra/codeimage/pull/288) [`9939393`](https://github.com/riccardoperra/codeimage/commit/99393936f53b09067a4c9884ea953fc0b9285b19) Thanks [@riccardoperra](https://github.com/riccardoperra)! - refactor: @solid-aria/dialog integration

- Updated dependencies [[`09882a0`](https://github.com/riccardoperra/codeimage/commit/09882a071b87b198691f4884dc3756ddccfe3c49), [`97833d0`](https://github.com/riccardoperra/codeimage/commit/97833d07a26f5ad4270a6a495594ac9f92a3c08d), [`9939393`](https://github.com/riccardoperra/codeimage/commit/99393936f53b09067a4c9884ea953fc0b9285b19), [`05b9b94`](https://github.com/riccardoperra/codeimage/commit/05b9b941edd70d60aef49dc1b86fcef531a0f968)]:
  - @codeimage/highlight@0.10.0
  - @codeimage/ui@0.8.1
  - @codeimage/config@8.0.0

## 0.20.0

### Minor Changes

- [#281](https://github.com/riccardoperra/codeimage/pull/281) [`18c1e22`](https://github.com/riccardoperra/codeimage/commit/18c1e224c4b717cad54b7c36f87d9501501197ce) Thanks [@riccardoperra](https://github.com/riccardoperra)! - perf: bundle/performance improvements, skeleton, split chunks and lazy loading

### Patch Changes

- Updated dependencies [[`6fa601c`](https://github.com/riccardoperra/codeimage/commit/6fa601c553f564fe94c54ad3469b1634d6b333b0), [`18c1e22`](https://github.com/riccardoperra/codeimage/commit/18c1e224c4b717cad54b7c36f87d9501501197ce)]:
  - @codeimage/config@7.0.0
  - @codeimage/highlight@0.9.0
  - @codeimage/locale@0.6.0
  - @codeimage/ui@0.8.0

## 0.19.2

### Patch Changes

- [#277](https://github.com/riccardoperra/codeimage/pull/277) [`9903fb6`](https://github.com/riccardoperra/codeimage/commit/9903fb67bdacd1e4d8327f7363ddfcfc5dd0eecc) Thanks [@alexandercerutti](https://github.com/alexandercerutti)! - fix: fix resize issue on Mac with different devicePixelRatio

## 0.19.1

### Patch Changes

- Updated dependencies [[`167a8f0`](https://github.com/riccardoperra/codeimage/commit/167a8f0d3a142c0ad314cc7b19ea93245f32f490), [`8f15683`](https://github.com/riccardoperra/codeimage/commit/8f156838938a012a0666632218153724667c0377)]:
  - @codeimage/ui@0.7.1
  - @codeimage/config@6.1.0

## 0.19.0

### Minor Changes

- [#265](https://github.com/riccardoperra/codeimage/pull/265) [`6f9154d`](https://github.com/riccardoperra/codeimage/commit/6f9154d04d8e1774cf7d6d8590bda8db9727ec49) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: add support for multiple tabs

### Patch Changes

- [#266](https://github.com/riccardoperra/codeimage/pull/266) [`d7e246b`](https://github.com/riccardoperra/codeimage/commit/d7e246bdd5408fc06614314a566703a5ba24df3b) Thanks [@hackpirodev](https://github.com/hackpirodev)! - fix: Missing bottom bar translations #207

- Updated dependencies [[`fc3b8fc`](https://github.com/riccardoperra/codeimage/commit/fc3b8fc413cd82eb6b461d0a1aad72b53ee35b35)]:
  - @codeimage/dom-export@1.10.0

## 0.18.0

### Minor Changes

- [#262](https://github.com/riccardoperra/codeimage/pull/262) [`f12b7ee`](https://github.com/riccardoperra/codeimage/commit/f12b7eeeb2dcc11d1856a64617381847b4cf6868) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: add editor background type

* [#258](https://github.com/riccardoperra/codeimage/pull/258) [`79058e8`](https://github.com/riccardoperra/codeimage/commit/79058e84bfbe627430cdd79939d19ae7322244b6) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: add support for gradient colors

### Patch Changes

- [#261](https://github.com/riccardoperra/codeimage/pull/261) [`41d2949`](https://github.com/riccardoperra/codeimage/commit/41d294914fb0ec241476fdaf62aa8ae3dfd5f408) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix: fix broken editor when themeId configuration does not match

* [#256](https://github.com/riccardoperra/codeimage/pull/256) [`10839dc`](https://github.com/riccardoperra/codeimage/commit/10839dc41edc22ca81002083c34d5150f705df3e) Thanks [@riccardoperra](https://github.com/riccardoperra)! - build: update SolidJS to 1.4.2

* Updated dependencies [[`41d2949`](https://github.com/riccardoperra/codeimage/commit/41d294914fb0ec241476fdaf62aa8ae3dfd5f408), [`f12b7ee`](https://github.com/riccardoperra/codeimage/commit/f12b7eeeb2dcc11d1856a64617381847b4cf6868), [`10839dc`](https://github.com/riccardoperra/codeimage/commit/10839dc41edc22ca81002083c34d5150f705df3e), [`79058e8`](https://github.com/riccardoperra/codeimage/commit/79058e84bfbe627430cdd79939d19ae7322244b6)]:
  - @codeimage/highlight@0.8.0
  - @codeimage/config@6.0.0
  - @codeimage/locale@0.5.1
  - @codeimage/ui@0.7.0

## 0.17.2

### Patch Changes

- [`a9556b8`](https://github.com/riccardoperra/codeimage/commit/a9556b830c351208b7084b2fefafef762d90bae2) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix: fix umami script

## 0.17.1

### Patch Changes

- [#251](https://github.com/riccardoperra/codeimage/pull/251) [`6c7d55b`](https://github.com/riccardoperra/codeimage/commit/6c7d55ba18d5481f096bc2d40887ca457ebc5b95) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix: fix query param conversion base64

## 0.17.0

### Minor Changes

- [#237](https://github.com/riccardoperra/codeimage/pull/237) [`ee59ba6`](https://github.com/riccardoperra/codeimage/commit/ee59ba6228624ef9c636646d8ee95df26d93b72a) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: add umami analytics

## 0.16.1

### Patch Changes

- [#231](https://github.com/riccardoperra/codeimage/pull/231) [`e82f8a0`](https://github.com/riccardoperra/codeimage/commit/e82f8a0f878ee75c70df630da0fe3530b3710b1f) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix open button on safari

## 0.16.0

### Minor Changes

- [#228](https://github.com/riccardoperra/codeimage/pull/228) [`2b7248e`](https://github.com/riccardoperra/codeimage/commit/2b7248e9ba080dec9de44f954a56d7f560dfd899) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Update dependencies and codemirror

* [#226](https://github.com/riccardoperra/codeimage/pull/226) [`e8aa8a3`](https://github.com/riccardoperra/codeimage/commit/e8aa8a3a2dd10e024991a42a9c858c665092d1e7) Thanks [@riccardoperra](https://github.com/riccardoperra)! - update deps, update codemirror

- [#214](https://github.com/riccardoperra/codeimage/pull/214) [`e3ca614`](https://github.com/riccardoperra/codeimage/commit/e3ca6148a66cee7919d8a34311cf5033480e692e) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Refactor theme integration

* [#221](https://github.com/riccardoperra/codeimage/pull/221) [`f9b8474`](https://github.com/riccardoperra/codeimage/commit/f9b84748a631e62d32a903898c7ca8caac668964) Thanks [@riccardoperra](https://github.com/riccardoperra)! - add support for copy to clipboard

- [#215](https://github.com/riccardoperra/codeimage/pull/215) [`f699075`](https://github.com/riccardoperra/codeimage/commit/f699075f7018a809c8aa52d5cbac434f0a77d77d) Thanks [@riccardoperra](https://github.com/riccardoperra)! - add terminal reflection option

### Patch Changes

- [#214](https://github.com/riccardoperra/codeimage/pull/214) [`719ac23`](https://github.com/riccardoperra/codeimage/commit/719ac23d91f93e11fe522633206787b56f8ef073) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Theme improvements

* [#210](https://github.com/riccardoperra/codeimage/pull/210) [`5a270ce`](https://github.com/riccardoperra/codeimage/commit/5a270ce57fad27854b6e006c31cc08b690087892) Thanks [@riccardoperra](https://github.com/riccardoperra)! - add space mono font support

- [#222](https://github.com/riccardoperra/codeimage/pull/222) [`058ebb6`](https://github.com/riccardoperra/codeimage/commit/058ebb666d27a2526cdc22b3ecf3743f44589d2c) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix disabled ShareButton on MacOSX

* [#223](https://github.com/riccardoperra/codeimage/pull/223) [`6350e1b`](https://github.com/riccardoperra/codeimage/commit/6350e1bbd36b76d114242ce30f8ceb92c92d0de1) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Style improvements for MacOSX

* Updated dependencies [[`719ac23`](https://github.com/riccardoperra/codeimage/commit/719ac23d91f93e11fe522633206787b56f8ef073), [`2b7248e`](https://github.com/riccardoperra/codeimage/commit/2b7248e9ba080dec9de44f954a56d7f560dfd899), [`f9b8474`](https://github.com/riccardoperra/codeimage/commit/f9b84748a631e62d32a903898c7ca8caac668964), [`643c6b6`](https://github.com/riccardoperra/codeimage/commit/643c6b668b81dd86b610aa21a71a5fb8c435b471), [`e8aa8a3`](https://github.com/riccardoperra/codeimage/commit/e8aa8a3a2dd10e024991a42a9c858c665092d1e7), [`e3ca614`](https://github.com/riccardoperra/codeimage/commit/e3ca6148a66cee7919d8a34311cf5033480e692e), [`f9b8474`](https://github.com/riccardoperra/codeimage/commit/f9b84748a631e62d32a903898c7ca8caac668964), [`6350e1b`](https://github.com/riccardoperra/codeimage/commit/6350e1bbd36b76d114242ce30f8ceb92c92d0de1)]:
  - @codeimage/highlight@0.7.0
  - @codeimage/config@5.0.0
  - @codeimage/locale@0.5.0
  - @codeimage/ui@0.6.0

## 0.15.2

### Patch Changes

- [#204](https://github.com/riccardoperra/codeimage/pull/204) [`6258d73`](https://github.com/riccardoperra/codeimage/commit/6258d73e196f5ba6489ab1a59b53c97d8583d9b7) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix: fix broken padding on image export

## 0.15.1

### Patch Changes

- [#200](https://github.com/riccardoperra/codeimage/pull/200) [`58210b8`](https://github.com/riccardoperra/codeimage/commit/58210b88bdd2d70154147879262a11975d7e0cec) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix: add click event to theme switcher radio item

- Updated dependencies [[`c868a0f`](https://github.com/riccardoperra/codeimage/commit/c868a0fe5a0590454067675ff93dd6d958404066)]:
  - @codeimage/config@4.0.0
  - @codeimage/highlight@0.6.0

## 0.15.0

### Minor Changes

- [`ab6887f`](https://github.com/riccardoperra/codeimage/commit/ab6887f1af6a9ca36415fce43dd22df36cb98982) Thanks [@riccardoperra](https://github.com/riccardoperra)! - refactor ui components

### Patch Changes

- [#171](https://github.com/riccardoperra/codeimage/pull/171) [`9447997`](https://github.com/riccardoperra/codeimage/commit/944799796006322d918497aad40976614e72319c) Thanks [@riccardoperra](https://github.com/riccardoperra)! - refactor: move TextField component to @codeimage/ui

* [#189](https://github.com/riccardoperra/codeimage/pull/189) [`5bf17fd`](https://github.com/riccardoperra/codeimage/commit/5bf17fd42cb76f0f7daf4618ca063467a8924772) Thanks [@riccardoperra](https://github.com/riccardoperra)! - refactor: move SvgIcon to @codeimage/ui

- [#191](https://github.com/riccardoperra/codeimage/pull/191) [`a8302a3`](https://github.com/riccardoperra/codeimage/commit/a8302a3a83e48668b76a472e8ea95a48d9035c77) Thanks [@riccardoperra](https://github.com/riccardoperra)! - refactor: move Snackbar to @codeimage/ui

* [#171](https://github.com/riccardoperra/codeimage/pull/171) [`d79dc27`](https://github.com/riccardoperra/codeimage/commit/d79dc27683d356a5b497df000653a0daa1b63f64) Thanks [@riccardoperra](https://github.com/riccardoperra)! - refactor: move RangeField to @codeimage/ui

- [#171](https://github.com/riccardoperra/codeimage/pull/171) [`facc278`](https://github.com/riccardoperra/codeimage/commit/facc2789d1afe097247bf9f1d14120e33097d51c) Thanks [@riccardoperra](https://github.com/riccardoperra)! - refactor: move Label to @codeimage/ui

* [#171](https://github.com/riccardoperra/codeimage/pull/171) [`8a70e40`](https://github.com/riccardoperra/codeimage/commit/8a70e401f7b936e7273999337119b494792a8185) Thanks [@riccardoperra](https://github.com/riccardoperra)! - refactor: move button, text and link package to @codeimage/ui

- [#193](https://github.com/riccardoperra/codeimage/pull/193) [`fc7ade6`](https://github.com/riccardoperra/codeimage/commit/fc7ade691b30dba92078d75512016a38bc92688e) Thanks [@riccardoperra](https://github.com/riccardoperra)! - refactor: add component factory

* [#171](https://github.com/riccardoperra/codeimage/pull/171) [`69ab2d3`](https://github.com/riccardoperra/codeimage/commit/69ab2d38f3294f51940c31b81fa5ca2e790c4bfc) Thanks [@riccardoperra](https://github.com/riccardoperra)! - refactor: move RadioBlock to @codeimage/ui

- [#171](https://github.com/riccardoperra/codeimage/pull/171) [`6da6ea1`](https://github.com/riccardoperra/codeimage/commit/6da6ea1a18e9b8acbcc0c1fb5c92c99f77386a07) Thanks [@riccardoperra](https://github.com/riccardoperra)! - refactor: move SegmentedField to @codeimage/ui

* [#171](https://github.com/riccardoperra/codeimage/pull/171) [`97bfc15`](https://github.com/riccardoperra/codeimage/commit/97bfc152e2913959e69eb96888b34707d62b123b) Thanks [@riccardoperra](https://github.com/riccardoperra)! - refactor: move Select to @codeimage/ui

- [#190](https://github.com/riccardoperra/codeimage/pull/190) [`aefbb90`](https://github.com/riccardoperra/codeimage/commit/aefbb9059f65d89c2c0a7ab540f3e40ffc72bc70) Thanks [@riccardoperra](https://github.com/riccardoperra)! - refactor: move PortalHost to @codeimage/ui

* [#171](https://github.com/riccardoperra/codeimage/pull/171) [`77091c2`](https://github.com/riccardoperra/codeimage/commit/77091c28c24dce9ac1c66195278c372b7e6135ec) Thanks [@riccardoperra](https://github.com/riccardoperra)! - refactor: move Dialog and Transition to @codeimage/ui

- [#188](https://github.com/riccardoperra/codeimage/pull/188) [`1f0dc28`](https://github.com/riccardoperra/codeimage/commit/1f0dc28966bb3a050114d0fe7d352d6668210ba2) Thanks [@riccardoperra](https://github.com/riccardoperra)! - refactor: move dropdown to @codeimage/ui

* [#171](https://github.com/riccardoperra/codeimage/pull/171) [`618f650`](https://github.com/riccardoperra/codeimage/commit/618f650dab1d24d9e84921717d216f2a1cf00e88) Thanks [@riccardoperra](https://github.com/riccardoperra)! - refactor: move Box to @codeimage/ui

- [#171](https://github.com/riccardoperra/codeimage/pull/171) [`39d3ad4`](https://github.com/riccardoperra/codeimage/commit/39d3ad401ec535172107098445be433384c5ac98) Thanks [@riccardoperra](https://github.com/riccardoperra)! - refactor: move ColorPicker to @codeimage/ui

- Updated dependencies [[`9447997`](https://github.com/riccardoperra/codeimage/commit/944799796006322d918497aad40976614e72319c), [`5bf17fd`](https://github.com/riccardoperra/codeimage/commit/5bf17fd42cb76f0f7daf4618ca063467a8924772), [`a8302a3`](https://github.com/riccardoperra/codeimage/commit/a8302a3a83e48668b76a472e8ea95a48d9035c77), [`dedd4b6`](https://github.com/riccardoperra/codeimage/commit/dedd4b69ecb912c035218ab873cf9aa458652392), [`d79dc27`](https://github.com/riccardoperra/codeimage/commit/d79dc27683d356a5b497df000653a0daa1b63f64), [`facc278`](https://github.com/riccardoperra/codeimage/commit/facc2789d1afe097247bf9f1d14120e33097d51c), [`8a70e40`](https://github.com/riccardoperra/codeimage/commit/8a70e401f7b936e7273999337119b494792a8185), [`fc7ade6`](https://github.com/riccardoperra/codeimage/commit/fc7ade691b30dba92078d75512016a38bc92688e), [`69ab2d3`](https://github.com/riccardoperra/codeimage/commit/69ab2d38f3294f51940c31b81fa5ca2e790c4bfc), [`6da6ea1`](https://github.com/riccardoperra/codeimage/commit/6da6ea1a18e9b8acbcc0c1fb5c92c99f77386a07), [`97bfc15`](https://github.com/riccardoperra/codeimage/commit/97bfc152e2913959e69eb96888b34707d62b123b), [`aefbb90`](https://github.com/riccardoperra/codeimage/commit/aefbb9059f65d89c2c0a7ab540f3e40ffc72bc70), [`77091c2`](https://github.com/riccardoperra/codeimage/commit/77091c28c24dce9ac1c66195278c372b7e6135ec), [`1f0dc28`](https://github.com/riccardoperra/codeimage/commit/1f0dc28966bb3a050114d0fe7d352d6668210ba2), [`618f650`](https://github.com/riccardoperra/codeimage/commit/618f650dab1d24d9e84921717d216f2a1cf00e88), [`acd1485`](https://github.com/riccardoperra/codeimage/commit/acd14853431297fa1769ee3ddc22cb71f51e7a4c), [`39d3ad4`](https://github.com/riccardoperra/codeimage/commit/39d3ad401ec535172107098445be433384c5ac98), [`ab6887f`](https://github.com/riccardoperra/codeimage/commit/ab6887f1af6a9ca36415fce43dd22df36cb98982)]:
  - @codeimage/ui@0.5.0
  - @codeimage/config@3.4.3
  - @codeimage/locale@0.4.6

## 0.14.7

### Patch Changes

- [#166](https://github.com/riccardoperra/codeimage/pull/166) [`0b61982`](https://github.com/riccardoperra/codeimage/commit/0b6198282e0be5bb32df10cefcc731e83b98c58c) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix: fix mac os terminal style margin

* [#165](https://github.com/riccardoperra/codeimage/pull/165) [`fa30bbe`](https://github.com/riccardoperra/codeimage/commit/fa30bbeaf83ab528973cbb23db97113b61a3f87e) Thanks [@riccardoperra](https://github.com/riccardoperra)! - build: update vite dependency

- [#163](https://github.com/riccardoperra/codeimage/pull/163) [`bf3cbf4`](https://github.com/riccardoperra/codeimage/commit/bf3cbf4f8698cf810ff4c7b15b1bf0f7f2b8ebee) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix: hidden tab accent and placeholder on export when empty

- Updated dependencies [[`7012ef8`](https://github.com/riccardoperra/codeimage/commit/7012ef8db63c6ae956c79bb09d652f474f6f4ee7), [`fa30bbe`](https://github.com/riccardoperra/codeimage/commit/fa30bbeaf83ab528973cbb23db97113b61a3f87e)]:
  - @codeimage/highlight@0.5.3
  - @codeimage/config@3.4.2
  - @codeimage/locale@0.4.5
  - @codeimage/ui@0.4.5

## 0.14.6

### Patch Changes

- [#160](https://github.com/riccardoperra/codeimage/pull/160) [`a5e0e30`](https://github.com/riccardoperra/codeimage/commit/a5e0e3001c2ede73813e08da3fc10aa105ded617) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix: fix export button stuck loading state on iOS

## 0.14.5

### Patch Changes

- [#157](https://github.com/riccardoperra/codeimage/pull/157) [`5958656`](https://github.com/riccardoperra/codeimage/commit/5958656c656ba211af0d4586a308f2a46bee1f9e) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix: fix loader color by terminal theme

## 0.14.4

### Patch Changes

- [#155](https://github.com/riccardoperra/codeimage/pull/155) [`efb7118`](https://github.com/riccardoperra/codeimage/commit/efb7118221839a8d270d08c25fa408bfa1c75179) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix: update codeimage preview assets

## 0.14.3

### Patch Changes

- [#153](https://github.com/riccardoperra/codeimage/pull/153) [`13921c9`](https://github.com/riccardoperra/codeimage/commit/13921c9e166706db8c8f5c6b4fa866f8ef7bafed) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix: add history plugin to CodeMirror options

- Updated dependencies [[`13921c9`](https://github.com/riccardoperra/codeimage/commit/13921c9e166706db8c8f5c6b4fa866f8ef7bafed)]:
  - @codeimage/config@3.4.1

## 0.14.2

### Patch Changes

- [#147](https://github.com/riccardoperra/codeimage/pull/147) [`28e6826`](https://github.com/riccardoperra/codeimage/commit/28e6826653020bcc84d12b90be07a75a4f5b0dc3) Thanks [@riccardoperra](https://github.com/riccardoperra)! - refactor: update style tokens

## 0.14.1

### Patch Changes

- [#145](https://github.com/riccardoperra/codeimage/pull/145) [`25323de`](https://github.com/riccardoperra/codeimage/commit/25323de50732cb8f07ee0ed5a5c08cac5caa8826) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix: fix export dialog translations on lang change

## 0.14.0

### Minor Changes

- 54e5311: feat: add tab name icon dropdown hint

### Patch Changes

- Updated dependencies [54e5311]
  - @codeimage/config@3.4.0

## 0.13.3

### Patch Changes

- 8af78af: fix: fix editor frame size and resizing

## 0.13.2

### Patch Changes

- c653319: fix: fix broken slider on firefox

## 0.13.1

### Patch Changes

- 03789fb: feat: add german language
- Updated dependencies [03789fb]
- Updated dependencies [b84600e]
  - @codeimage/config@3.3.1
  - @codeimage/highlight@0.5.2

## 0.13.0

### Minor Changes

- a376af1: feat: add dynamic imports for tab svg icon

### Patch Changes

- 2c5d528: fix: fix accessibility issues
- 280de75: refactor(locale): replaced i18n core with solid-primitives
- Updated dependencies [2c5d528]
- Updated dependencies [a376af1]
- Updated dependencies [280de75]
  - @codeimage/config@3.3.0
  - @codeimage/ui@0.4.4
  - @codeimage/locale@0.4.4

## 0.12.1

### Patch Changes

- fd7b506: feat: improve style for selected sidebar theme

## 0.12.0

### Minor Changes

- 64f6ea9: feat: add theme search input
- 2ca72c8: feat: add editor hotkey

## 0.11.0

### Minor Changes

- 3e3613e: feat: add auto language switch on extension change

### Patch Changes

- Updated dependencies [3e3613e]
- Updated dependencies [abd80ec]
  - @codeimage/config@3.2.0

## 0.10.3

### Patch Changes

- 70c6f4a: fix: fix footer links

## 0.10.2

### Patch Changes

- 9d538e7: feat: add material palenight theme
- Updated dependencies [9d538e7]
  - @codeimage/config@3.1.1
  - @codeimage/highlight@0.5.1

## 0.10.1

### Patch Changes

- cb07d0f: chore: update logos

## 0.10.0

### Minor Changes

- 69e52be: feat: add terminal dynamic tab icon and language configuration

### Patch Changes

- c8dff60: feat: add brand logo on terminal image
- Updated dependencies [69e52be]
  - @codeimage/config@3.1.0

## 0.9.0

### Minor Changes

- a54c1e6: feat: add custom theme api improvements

### Patch Changes

- 1e9495e: feat: add night owl theme
- 36f7cde: feat: add duotone-dark theme
- 2510d86: fix: fix cut dialog buttons in android webview
- Updated dependencies [1e9495e]
- Updated dependencies [a54c1e6]
- Updated dependencies [0e38805]
- Updated dependencies [36f7cde]
- Updated dependencies [1266e9c]
  - @codeimage/highlight@0.5.0
  - @codeimage/config@3.0.0

## 0.8.3

### Patch Changes

- ff4d634: fix: fix broken image export using safari
- 5b2727f: feat: add native select input on mobile modality
  fix: fix select overflow on bottom bar
- Updated dependencies [ff4d634]
  - @codeimage/config@2.0.4
  - @codeimage/locale@0.4.3
  - @codeimage/highlight@0.4.4
  - @codeimage/ui@0.4.3

## 0.8.2

### Patch Changes

- 4d087e3: Workflow update
- Updated dependencies [4d087e3]
  - @codeimage/config@2.0.3
  - @codeimage/locale@0.4.2
  - @codeimage/highlight@0.4.3
  - @codeimage/ui@0.4.2

## 0.8.1

### Patch Changes

- c8ffdf7: New changeset workflow
- Updated dependencies [c8ffdf7]
  - @codeimage/config@2.0.2
  - @codeimage/locale@0.4.1
  - @codeimage/highlight@0.4.2
  - @codeimage/ui@0.4.1

## 0.8.0

### Minor Changes

- d8bf2ff: add custom export modal button

### Patch Changes

- 96e2b77: feat: add arc dark theme
- Updated dependencies [96e2b77]
  - @codeimage/config@2.0.1
  - @codeimage/highlight@0.4.1

## 0.7.0

### Minor Changes

- d53c7c8: feat: add mobile ui
- d44324d: feat: add pwa support
- 97ab722: feat: add font change support

### Patch Changes

- da5674c: feat: add arc dark theme
- Updated dependencies [d53c7c8]
- Updated dependencies [d44324d]
- Updated dependencies [da5674c]
- Updated dependencies [97ab722]
  - @codeimage/config@2.0.0
  - @codeimage/locale@0.4.0
  - @codeimage/highlight@0.4.0
  - @codeimage/ui@0.4.0

## 0.6.0

### Minor Changes

- f653b6f: feat: add multiple language editor support
- fda1ee7: feat: add @codeimage/config

### Patch Changes

- Updated dependencies [f653b6f]
- Updated dependencies [fda1ee7]
  - @codeimage/locale@0.3.0
  - @codeimage/highlight@0.3.0
  - @codeimage/ui@0.3.0
  - @codeimage/config@1.0.0

## 0.5.1

### Patch Changes

- 9b497d2: fix resizable frame rtl drag

## 0.5.0

### Minor Changes

- d29b226: feat: add info line on resize

### Patch Changes

- Updated dependencies [d29b226]
  - @codeimage/highlight@0.2.2

## 0.4.0

### Minor Changes

- 3e39434: feat: add export action

## 0.3.1

### Patch Changes

- 01b9832: feat: add synthwave84 theme
- Updated dependencies [01b9832]
  - @codeimage/highlight@0.2.1

## 0.3.0

### Minor Changes

- 171d02f: Update package to @codeimage
- 56a7c2b: feat: add language selector

### Patch Changes

- Updated dependencies [171d02f]
- Updated dependencies [56a7c2b]
  - @codeimage/locale@0.2.0
  - @codeimage/highlight@0.2.0
  - @codeimage/ui@0.2.0

## 0.2.0

### Minor Changes

- 642944c: Add localization support

### Patch Changes

- Updated dependencies [642944c]
- Updated dependencies [1d6b98e]
  - @codeimage/locale@0.1.0

## 0.1.0

### Minor Changes

- 5d94d1c: Add dynamic theme switch

### Patch Changes

- Updated dependencies [5d94d1c]
  - @codeimage/highlight@0.1.0
  - @codeimage/ui@0.1.0

## 0.0.2

### Patch Changes

- Add ui dynamic theme support
- Updated dependencies
  - @codeimage/highlight@0.0.2
  - @codeimage/ui@0.0.2
