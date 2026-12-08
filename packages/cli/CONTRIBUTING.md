# Contributing to the CodeImage CLI

## Development

```sh
pnpm install
pnpm libs:build
pnpm --filter=@codeimage-app/cli test
pnpm --filter=@codeimage-app/cli build
node packages/cli/dist/bin.js README.md -o /tmp/readme.png
```

`src/args.ts` parses options. `src/snapshot.ts` builds the snapshot and reads
presets using the schema exported by `@codeimage/render`. `src/bin.ts` renders
through `createRenderer`, with `renderAnimation` for `--animate`, and owns
files, streams, and exit codes. `src/ui.ts` writes everything else to stderr.
Feature flags live in `src/flags/`, one file each. `src/flags/timeline.ts`
parses `--timeline` into code inputs and the animation settings that
`planAnimation` merges over a preset's.

The language of a tab comes from its file name through `inferLanguageFromPath`
in `@codeimage/config`, falling back to plain text. `DEFAULT_SCALE` in
`src/args.ts` controls both argument parsing and the help text.

## Agent skill

Regenerate `skills/codeimage/references/options.md` after changing the CLI
flags, preset fields, or supported values:

```sh
pnpm --filter=@codeimage-app/cli skill:generate
```

`src/skill/reference.test.ts` fails when the reference is out of date, when it
misses a render option, or when `SKILL.md` names a flag the CLI does not
define. The generator parses the example with the same preset parser the CLI
uses.

## Web parity

With the mock web app running on port 4434, check CLI parity with:

```sh
pnpm exec tsx packages/cli/scripts/web-parity.ts
```

The script copies saved presets through the web menu and compares the CLI
output with Chrome screenshots of the export node at native scales 1 and 2.
It uses `launchChrome(scale)` with `viewport: null` and checks the actual DPR.
Scale 1 exercises the CLI default without a `--scale` flag. Images and results
go to `/tmp/swarm-p4-restack`. Use `--url` and `--out` to change the defaults.
The script stops at the first cell above 0.5% at pixelmatch threshold 0.1.
Inspect that cell's diff before continuing.

The Node-only feature checks run the built CLI and inspect its output files.
Run them inside tmux when verifying a change.

```sh
node .agents/skills/verify-codeimage/scripts/cli/feature-flags/index.mjs /tmp/swarm-cli-flags
```

## Packed distribution

Run `pnpm --filter=@codeimage-app/cli pack` after `pnpm libs:build`. The build
bundles the renderer JavaScript and copies its SSR assets and fonts into the
CLI distribution. `scripts/package.mjs` creates the publish manifest from the
CLI metadata and the renderer's runtime dependencies, and copies `README.md`
and the repository `LICENSE`. npm installs Takumi and its platform-specific
native binding. No browser is needed.

`publish/` is generated and excluded from the workspace.

## MP4 verification

Reproduce the CLI live lanes from a tmux pane after building:

```sh
node .agents/skills/verify-codeimage/scripts/cli/mp4/index.mjs /tmp/a6-live /absolute/base/dist/bin.js
node packages/cli/scripts/benchmark-mp4.mjs /tmp/a6-perf /absolute/base/dist/bin.js
```

The base build must retain its sibling `dist` assets and runtime dependencies.
The live helper checks WebP regression, MP4 metadata, missing-dependency
errors, resolver order, missing libx264, concurrent encoding, odd dimensions,
Ctrl+C, and formats that do not need ffmpeg. Set `A6_FFMPEG` / `A6_FFPROBE` to
change the executables used for inspection. The CLI uses ffmpeg on PATH.

For lane 10, run
`VERIFY_AUDIT=1 VERIFY_CASES=web-mp4 VERIFY_BROWSER_CHANNEL=chrome ARTIFACT_DIR=/tmp/a6-web-parity node .agents/skills/verify-codeimage/scripts/verify.mjs`.
The helper starts its own MSW development server, exports through the web
controls, reads the actual saved JSON, and compares its CLI MP4. It uses
Current frame with steps of different natural sizes. Set `A6_CASE=hidden` or
`A6_CASE=signature` for those variants, `A6_FPS=24` or `A6_FPS=50` to change
the default 30 fps, and `A6_WEB_HEAD` to record the web server's source
revision. The perf helper waits for load below 8 before every timed cold
process, records ten interleaved WebP pairs, then ten MP4 exports, and checks
output dimensions and frame counts. ffmpeg must already be installed on PATH.
