---
name: codeimage
description: Render source code, a diff or a code change as a PNG, JPEG, WebP or SVG image, or as an animated GIF, WebP or MP4, with the CodeImage CLI. Use it when the user asks for an image, screenshot, GIF or video of code for a README, docs, a social post or a pull request.
---

# CodeImage CLI

`codeimage` turns files, stdin or a unified diff into an image of a code window, with the themes and fonts of the CodeImage web app. It runs in Node.js 24 or later with no browser. Run it with `pnpm dlx @codeimage-app/cli` or `npx @codeimage-app/cli` when it is not installed, in place of `codeimage` below.

## When to use it

- The user wants a picture of code: a file, a range of lines, a snippet or a diff.
- The user wants an animation that shows code changing from one version to the next.
- The image is for a README, documentation, a blog post, a social post or a pull request.

## Workflow

1. Pick the input. Each file becomes a tab. Pipe a snippet through stdin with `--lang`, or pipe `git diff` with `--diff`. Write a snippet that only exists in the conversation to a temporary file first.
2. Pick the flags. `--lines` crops long files, `--highlight` and `--focus` point at lines, `--theme` and `--font` change the look, `--size` gives a fixed social size. Every flag and value is in `references/options.md`.
3. Always pass `-o` with a file path. The extension picks the format.
4. Run the command and read the result. On success stdout holds only the written paths, one per line, and the exit code is 0. Progress, warnings and errors go to stderr.
5. Report the paths to the user, or attach the image.

## Examples

A range of lines with a theme, at twice the pixel density for a README:

```sh
codeimage src/server.ts --lines 10-40 --theme dracula --scale 2 -o docs/server.png
```

The current change for a pull request, one tab per changed file:

```sh
git diff | codeimage --diff -o changes.png
```

A snippet from stdin with highlighted lines and an alt text file next to the image:

```sh
printf 'const answer = 42;\nconsole.log(answer);\n' | codeimage --lang javascript --highlight 2 --alt -o snippet.png
```

An Open Graph card with a signature for a social post:

```sh
codeimage src/index.ts --lines 1-20 --size og --signature @me -o card.png
```

An animation that morphs one version of a file into the next:

```sh
codeimage before.ts after.ts --animate --hold 1200 -o change.gif
```

The same animation as MP4, which needs ffmpeg:

```sh
codeimage before.ts after.ts --animate -o change.mp4
```

## Rules

- Secrets are redacted by default. Each one is masked in the image and listed on stderr. Pass `--no-redact` only when the user asks to show them.
- `--offline` never touches the network. Bundled fonts work offline. Another `--font` must already be cached with `codeimage fonts install <id>`.
- `--size` exports at an exact size, so it cannot be combined with `--scale`.
- MP4 needs ffmpeg with libx264 on PATH, in `CODEIMAGE_FFMPEG` or given with `--ffmpeg <path>`. Without it the command exits with 2. GIF, WebP and APNG need nothing else.
- `--split-tabs` and `--alt` need a file output and do not combine with `--animate`.
- Exit codes: 0 on success, 1 when rendering or writing fails, 2 for invalid flags, inputs or presets. Read stderr for the reason and fix the command.
- stdout holds only the written image or video paths. With `-o -` it holds the image bytes instead, so never print it to the terminal.
- Use only the flags and values in `references/options.md`. An unknown theme, language, font or size exits with 2 and lists the valid values.
