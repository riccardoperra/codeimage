---
name: codeimage
description: Render source code, a diff or a code change as a PNG, JPEG, WebP or SVG image, or as an animated GIF, WebP or MP4 that walks through code changing step by step, with the CodeImage CLI. Use it when the user asks for an image, screenshot, GIF or video of code for a README, docs, a social post or a pull request.
---

# CodeImage CLI

`codeimage` turns files, stdin or a unified diff into an image of a code window, with the themes and fonts of the CodeImage web app. It runs in Node.js 24 or later with no browser. Run it with `pnpm dlx @codeimage-app/cli` or `npx @codeimage-app/cli` when it is not installed, in place of `codeimage` below.

## When to use it

- The user wants a picture of code: a file, a range of lines, a snippet or a diff.
- The user wants an animation or video that shows code changing from one version to the next: a refactor, a bug fix, a feature built up step by step, or a tutorial.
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

## Animations with a timeline

To animate code you write yourself, describe every step in one timeline and pass it with `--timeline`. The CLI holds each step, then morphs it into the next: tokens both steps keep slide to their new place, removed tokens fade out and new tokens fade in. `--timeline` implies `--animate` and takes no input files.

Pass the timeline on stdin with a quoted heredoc, so the code needs no shell escaping:

```sh
codeimage --timeline - -o refactor.mp4 <<'JSON'
{
  "hold": 1000,
  "steps": [
    {"name": "sum.ts", "code": "function sum(a, b) {\n  return a + b;\n}"},
    {"code": "const sum = (a, b) => a + b;", "transition": 600, "easing": "snappy"},
    {"code": "const sum = (a: number, b: number): number => a + b;", "hold": 2000}
  ]
}
JSON
```

`--timeline` also takes a path to a JSON file, whose `file` steps are read relative to it, or inline JSON that starts with `{`.

Timeline fields, all optional except `steps`:

- `steps`: two or more steps, in order.
- `hold`: milliseconds each step stays still, 0 to 10000. Default 800.
- `transition`: milliseconds of each morph, 100 to 5000. Default 700.
- `easing`: `smooth`, `snappy`, `strong`, `linear` or `cubic-bezier(x1, y1, x2, y2)`. Default `smooth`.
- `fps`: 24, 30, 50 or 60. Default 30.
- `header`: `{"mode": "tab"}` shows the step's tab, `{"mode": "tabs"}` every tab, `{"mode": "title", "title": "..."}` a fixed title.

Step fields:

- `code` or `file`: the code of the step, inline or read from a file. Give exactly one.
- `name`: the tab name, such as `sum.ts`. A step without one keeps the previous name, so the animation reads as one file changing.
- `language`: a language id from `references/options.md`. Default: from `name`, then `--lang`.
- `hold`, `transition`, `easing`: override the timeline values for this step. `transition` and `easing` describe the morph into this step.

Plan the story before writing steps. Change a few lines per step so each morph is easy to follow, keep unchanged lines identical so they slide instead of fading, and hold longer on the last step. `--hold`, `--transition`, `--easing` and `--fps` override every step. `--theme`, `--font`, `--size`, `--signature` and the other look flags work as usual.

## Rules

- Secrets are redacted by default. Each one is masked in the image and listed on stderr. Pass `--no-redact` only when the user asks to show them.
- `--offline` never touches the network. Bundled fonts work offline. Another `--font` must already be cached with `codeimage fonts install <id>`.
- `--size` exports at an exact size, so it cannot be combined with `--scale`.
- MP4 needs ffmpeg with libx264 on PATH, in `CODEIMAGE_FFMPEG` or given with `--ffmpeg <path>`. Without it the command exits with 2. GIF, WebP and APNG need nothing else.
- `--split-tabs` and `--alt` need a file output and do not combine with `--animate` or `--timeline`.
- A timeline with an unknown field, a value out of range or a single step exits with 2, and stderr names the field, such as `steps.1.hold`.
- Exit codes: 0 on success, 1 when rendering or writing fails, 2 for invalid flags, inputs or presets. Read stderr for the reason and fix the command.
- stdout holds only the written image or video paths. With `-o -` it holds the image bytes instead, so never print it to the terminal.
- Use only the flags and values in `references/options.md`. An unknown theme, language, font or size exits with 2 and lists the valid values.
