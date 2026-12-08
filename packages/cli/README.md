# CodeImage CLI

> Turn source code into images, GIFs, and videos from your terminal, your CI, or
> your coding agent.

[![npm version](https://img.shields.io/npm/v/@codeimage-app/cli)](https://www.npmjs.com/package/@codeimage-app/cli)
[![Node.js](https://img.shields.io/node/v/@codeimage-app/cli)](https://nodejs.org)
[![License](https://img.shields.io/npm/l/@codeimage-app/cli)](https://github.com/riccardoperra/codeimage/blob/main/LICENSE)

`codeimage` renders files, stdin, or a `git diff` as a code window, with the
same themes, fonts, and presets as the [CodeImage](https://codeimage.dev) web
app. It runs in Node.js with no browser.

- **Images**: PNG, JPEG, WebP, and SVG, at any pixel ratio or at an exact
  social size.
- **Animations**: GIF, WebP, APNG, and MP4 that morph one version of the code
  into the next.
- **Timelines**: a whole animation, code and timing, in one JSON document.
- **Diffs and marks**: render a `git diff`, highlight and focus lines.
- **Safe by default**: secrets are masked before anything is drawn.
- **Made for agents**: ships an agent skill, writes only paths to stdout, and
  names the exact flag or field when a command is wrong.

## Contents

- [Install](#install)
- [Quick start](#quick-start)
- [Images](#images)
- [Animations](#animations)
- [Timelines](#timelines)
- [MP4 and ffmpeg](#mp4-and-ffmpeg)
- [Use it with AI agents](#use-it-with-ai-agents)
- [Fonts and offline rendering](#fonts-and-offline-rendering)
- [Scripting](#scripting)
- [Options reference](#options-reference)

## Install

Requires Node.js 24 or later.

```sh
npm install --global @codeimage-app/cli
```

Or run it without installing:

```sh
npx @codeimage-app/cli src/index.ts -o index.png
pnpm dlx @codeimage-app/cli src/index.ts -o index.png
```

## Quick start

```sh
# A file as a PNG
codeimage src/example.ts -o example.png

# A snippet from stdin
cat example.py | codeimage --lang python -o example.png

# Several files as tabs, with a theme, as SVG
codeimage a.ts b.py c.rs --theme dracula -o tabs.svg

# Lines 10 to 30 at twice the pixel density
codeimage src/example.ts --lines 10-30 --scale 2 -o lines.png

# The current change, one tab per file
git diff | codeimage --diff -o changes.png

# Two versions of a file morphing into each other
codeimage before.ts after.ts --animate -o change.gif
```

## Images

Each input file becomes a tab. With no files, the command reads stdin. Use `-`
among the files to add stdin as a tab. The language comes from each file name,
falling back to plain text. `--lang` sets it for every tab.

`--lines 10-30` keeps lines 10 to 30 of each file and numbers the gutter from 10.
An end past the last line is clipped. A start past the last line is an error.

The format comes from `--format`, else from the `-o` extension, else PNG.
`--scale` is the pixel ratio, above 0 and at most 3, default 1. The image width
follows the content.

### Presets

In the web app, open a saved preset's menu and choose **Copy as CLI config**.
Save the JSON to a file and pass it to `--preset`. It holds the preset's
`frame`, `terminal`, and `editor` sections. Use `terminal.surface` set to
`wash` for Accent wash, `terminal.type` for the window style, and
`terminal.borderType` for the border. `--theme` replaces the preset's theme,
frame background, window background, and window text color.

```sh
codeimage src/example.ts --preset preset.json -o preset.png
```

The [preset JSON reference](skills/codeimage/references/options.md#preset-json)
lists the fields and includes a Card preset with Accent wash and a Hairline
border.

### Diffs, highlights, and focus

`--diff` imports unified diffs from stdin or files. Each changed text file
becomes a tab with added and removed marks. Binary-only and malformed input
is a usage error.

```sh
git diff | codeimage --diff -o changes.png
codeimage changes.diff --diff --split-tabs -o changes.png
codeimage foo.ts --focus 3-5 --focus 9 --highlight 4 -o focused.png
```

`--highlight` and `--focus` accept comma-separated line numbers and inclusive
ranges such as `3-5,9`. Repeat either flag to add ranges. Focus keeps those lines
bright and dims the others, independently of highlight, added, or removed
marks. A line can be both focused and highlighted. If no focused line is in
the output, dimming stays off. A bare `--focus` is a usage error.

With `--lines`, both flags refer to the numbered lines in the output. Shiki
annotation comments become marks through the language's comment syntax.
`[!code focus]` focuses one line and `[!code focus:N]` focuses N lines. These
ranges add to `--focus` without adding highlights. The CLI removes annotation
comments before applying `--lines`. A standalone annotation targets the next
code line. Existing focus ranges are clipped and remapped to the selection.

### Social sizes and signatures

`--size` sets an exact output size. Like the web export, a target has no
pixel ratio, so `--scale` with `--size` is a usage error.

| Target              | Pixels      |
| ------------------- | ----------- |
| `x-landscape`       | 1600 × 900  |
| `square`            | 1080 × 1080 |
| `linkedin-portrait` | 1080 × 1350 |
| `og`                | 1200 × 630  |

The window centers inside the target and scales down to fit.
`--signature @handle` adds a frame signature. `--signature-position` accepts
`bottom-left` or `bottom-right`, with `bottom-right` as the default. It needs
`--signature` or a preset that has a signature.

```sh
codeimage foo.ts --size x-landscape --signature @me -o social.png
```

### One image per tab and alt text

`--split-tabs` writes one image per tab as `out-01.png`, `out-02.png`, and so
on for `-o out.png`. It also supports JPEG, WebP, and SVG. Each image contains
only its input tab. `--alt` writes `out.png.alt.txt` with alt text for the
visible tab, as the web app does. With both flags, each numbered image gets its
own sidecar. Both flags require a file output instead of stdout.

```sh
codeimage a.ts b.py c.rs --split-tabs --alt -o out.png
codeimage foo.ts --lines 5-12 --alt -o range.png
```

### Secrets

Secret redaction runs by default. Each secret is masked in the image and alt
text, and stderr lists it with the input name, line, column, and rule id,
followed by `redacted 1 secret` or `redacted N secrets`. `--no-redact` keeps
the original code.

## Animations

`--animate` writes one animation. Each input file is a step, in the order
given. A step holds its tab, then morphs into the next one. Tokens that both
steps keep slide to their new place, removed tokens fade out, and new tokens
fade in.

```sh
codeimage step1.ts step2.ts step3.ts --animate -o demo.webp
codeimage step1.ts step2.ts --animate --hold 1200 --transition 600 -o demo.gif
codeimage step1.ts step2.ts --animate -o demo.mp4
```

The format comes from `--format`, else from the `-o` extension, else WebP.
Without `-o` the file is `codeimage.webp`, or stdout when it is redirected, as
for a still image. Progress and notes go to stderr.

| Extension       | Format                                             |
| --------------- | -------------------------------------------------- |
| `.webp`         | Animated WebP, lossless                            |
| `.gif`          | GIF                                                |
| `.apng`, `.png` | Animated PNG                                       |
| `.mp4`          | H.264 video, see [MP4 and ffmpeg](#mp4-and-ffmpeg) |

Any other extension is a usage error.

| Flag           | Value                                                    | Default  |
| -------------- | -------------------------------------------------------- | -------- |
| `--hold`       | Milliseconds a step stays still                          | 800      |
| `--transition` | Milliseconds of each morph                               | 700      |
| `--easing`     | `smooth`, `snappy`, `strong`, `linear`, `cubic-bezier()` | `smooth` |
| `--fps`        | 24, 30, 50, or 60                                        | 30       |

The animation is as large as the largest step, and a smaller step sits centered
in it. The first and last frame of a morph are the still images of its two
steps. The other flags apply to every step, so `--theme`, `--preset`,
`--lines`, `--size`, `--signature`, `--diff`, and redaction work as for a still
image. `--split-tabs` and `--alt` do not combine with `--animate`.

A GIF plays at 50 fps when the settings ask for 50 or 60, and at 25 fps
otherwise, as in the web export. When `--fps` or the saved settings ask for
another rate, the command names the rate it used on stderr. Each GIF frame has
its own 256 colors, so a gradient shows bands and a small detail can change
color between frames. WebP, animated PNG, and MP4 keep every pixel.

### Projects and presets

A project the web app saved plays as the editor's export does when it is the
only input:

```sh
codeimage project.json --animate -o demo.gif
```

It keeps its tabs, frame, and terminal, and its `animation`: the steps in their
order, each step's hold and the transition that leads into it, the easing, the
fps, and the header mode (active tab, every tab, or a title). `--preset`,
`--theme`, `--lines`, and `--lang` do not combine with a project input.

A preset can hold an `animation` section in the same shape. Its steps give
their hold and transition to the input files in order, and its header applies
to every frame. Values out of range are clamped and invalid ones fall back to
the defaults, as in the editor. A flag sets its value for every step and
overrides the saved settings.

## Timelines

`--timeline` describes a whole animation in one JSON document: the code of
each step and its timing. It implies `--animate` and takes no input files. The
value is a path to a JSON file, inline JSON that starts with `{`, or `-` to read
it from stdin.

```sh
codeimage --timeline steps.json -o demo.mp4
codeimage --timeline '{"steps":[{"code":"let a = 1"},{"code":"let a = 2"}]}' -o demo.gif
codeimage --timeline - -o demo.webp <<'JSON'
{
  "hold": 1000,
  "easing": "snappy",
  "steps": [
    {"name": "sum.ts", "code": "function sum(a, b) {\n  return a + b;\n}"},
    {"code": "const sum = (a, b) => a + b;", "transition": 500},
    {"code": "const sum = (a: number, b: number) => a + b;", "hold": 2000}
  ]
}
JSON
```

| Field        | Value                                                                         | Default  |
| ------------ | ----------------------------------------------------------------------------- | -------- |
| `steps`      | Two or more steps, in order                                                   | required |
| `hold`       | Milliseconds each step stays still, 0 to 10000                                | 800      |
| `transition` | Milliseconds of each morph, 100 to 5000                                       | 700      |
| `easing`     | `smooth`, `snappy`, `strong`, `linear`, `cubic-bezier()`                      | `smooth` |
| `fps`        | 24, 30, 50, or 60                                                             | 30       |
| `header`     | `{"mode": "tab"}`, `{"mode": "tabs"}`, or `{"mode": "title", "title": "..."}` | `tab`    |

| Step field                     | Value                                                                                            |
| ------------------------------ | ------------------------------------------------------------------------------------------------ |
| `code` or `file`               | The code of the step, inline or from a file. Give exactly one                                    |
| `name`                         | The tab name. Defaults to the file name, else to the previous step's name                        |
| `language`                     | A language ID. Defaults to `--lang`, then the language inferred from the tab name, then plain text |
| `hold`, `transition`, `easing` | Override the timeline values for this step. `transition` and `easing` describe the morph into it |

A `file` is read relative to the timeline file, or to the working directory
for inline JSON and stdin. An unknown field, a value out of range, or a single
step is a usage error that names the field, such as `steps.1.hold`. `--hold`,
`--transition`, `--easing`, and `--fps` override every step, and the look
flags and `--preset` apply as usual.

## MP4 and ffmpeg

MP4 requires a user-installed ffmpeg build with the libx264 encoder. PNG,
WebP, GIF, and APNG need nothing else.

```sh
# macOS, with Homebrew: https://brew.sh
brew install ffmpeg
# Windows
winget install --id Gyan.FFmpeg -e --source winget
# Linux, using your distro's package manager
sudo apt install ffmpeg
sudo dnf install ffmpeg
sudo pacman -S ffmpeg
```

```sh
codeimage a.ts b.ts --animate -o demo.mp4
codeimage a.ts b.ts --animate --format mp4 -o - > demo.mp4
codeimage a.ts b.ts --animate -o demo.mp4 --ffmpeg /opt/bin/ffmpeg
```

The CLI tries `--ffmpeg <path>`, `CODEIMAGE_FFMPEG`, then `ffmpeg` on PATH.
A `--ffmpeg` path that is not an executable file exits with code 2 instead of
falling back to PATH. A `CODEIMAGE_FFMPEG` path that is not an executable file
prints a warning and falls back to PATH. On Windows it also checks
`%LOCALAPPDATA%\Microsoft\WinGet\Links\ffmpeg.exe` after PATH. The selected
executable must list libx264 in `ffmpeg -hide_banner -encoders`.

When ffmpeg is missing in an interactive terminal, macOS and Windows users
can confirm a package-manager installation. This requires brew or winget on
PATH. The CLI resolves ffmpeg again after installation and continues
rendering. If ffmpeg is still missing, restart your terminal or pass
`--ffmpeg <path>`. Linux, CI, non-TTY, and quiet runs print installation
instructions and exit with code 2. They never prompt or run a package manager.

MP4 uses H.264 High profile, a keyframe every two seconds, BT.709 limited
range, and YUV 4:2:0. Odd dimensions grow by one pixel with the edge repeated.
The file supports progressive playback (`faststart`). Redirected stdout holds
only the MP4 bytes. Encoding writes a temporary file before publishing the
output, and Ctrl+C removes it and stops the encoder.

## Use it with AI agents

The CLI is built to be driven by a coding agent such as Claude Code or Codex.
It needs no browser, writes only file paths to stdout, exits with 2 and names
the bad flag or field when a command is wrong, and takes a whole animation as
one JSON timeline. Things to ask an agent for:

- **A picture for a pull request.** "Render the change in this branch as an
  image and attach it to the PR description."
- **README and docs images.** "Render lines 10 to 40 of `src/server.ts` at 2x
  with the dracula theme for the README."
- **A refactor as a video.** "Show how `parseConfig` went from callbacks to
  async/await as an MP4, one step per change."
- **A tutorial built up step by step.** "Write a 6-step animation that builds
  a Fastify route from an empty file, and hold longer on the last step."
- **Social posts.** "Make an Open Graph card of this snippet with my signature,
  and a GIF of the same change for a post."
- **Release notes.** "For each new API in this release, make a before and
  after animation."

For animations the agent writes the steps itself and pipes them through
`--timeline -`, so the code needs no shell escaping. See
[Timelines](#timelines).

### The agent skill

The package ships an agent skill in the
[Agent Skills](https://agentskills.io) format. Start a coding agent with a
prompt such as:

> Run `npx @codeimage-app/cli skills` to retrieve CLI information, then
> generate an image of `src/index.ts`.

```sh
codeimage skills
codeimage skills --path
```

`skills` prints the skill and the options and preset JSON reference to
stdout. `skills --path` prints the folder that holds them. Copy that folder
into `.claude/skills/` or `.agents/skills/` to keep the skill available.

To install it with the [`skills`](https://github.com/vercel-labs/skills) CLI:

```sh
npx skills add riccardoperra/codeimage
```

It asks which agents to install it for, and whether to install it in the
project or globally. Pass `-g` to install it globally. In Claude Code the
skill is then available as `/codeimage`.

## Fonts and offline rendering

Inter and JetBrains Mono are bundled. Other code fonts and emoji/CJK fallbacks
download on first use. Each URL pins a version or Git commit and a SHA-256.
Every cached read verifies the size and hash. A corrupt entry downloads again;
a mismatched download fails without installing the bytes.

```sh
codeimage foo.ts --font fira-code -o out.png
codeimage fonts install fira-code noto-sans-kr twemoji
codeimage fonts install --all
codeimage fonts list --json
codeimage foo.ts --font fira-code --offline -o out.png
codeimage foo.ts --font-file ./MyMono.ttf --offline -o out.png
codeimage fonts clean -y
```

The cache defaults to `~/Library/Caches/codeimage` on macOS,
`$XDG_CACHE_HOME/codeimage` or `~/.cache/codeimage` on Linux, and
`%LOCALAPPDATA%\codeimage` on Windows. `CODEIMAGE_CACHE_DIR` overrides the root.
Verified objects live in `fonts/sha256/<hash>`. Two CLI versions can share them.
A read-only cache uses verified downloaded bytes for that operation and reports
how to choose a writable directory.

`fonts list` reports bundled, cached, partial or missing families, file counts,
and available/total bytes. `install` fetches every subset of a named family;
`--all` also installs fallbacks. `install --offline` verifies existing files.
Without names, an interactive terminal offers a selection; scripts require
names or `--all`. `clean` confirms in an interactive terminal unless `-y` is set.
It removes only the managed font subtree. Active renders can refill it.

A default Latin render works offline with an empty cache. `--offline` disables
all network access, including background and avatar requests. Avatars use
initials; a remote background fails. A missing font prints its install command.
`--font-file` accepts one TTF, OTF, WOFF or WOFF2 file. It overrides preset font
selection, cannot be combined with `--font`, and never enters the cache.
Collections are unsupported.

## Scripting

`-o -` writes only image data to stdout. Without `-o`, redirected stdout
receives the image; a terminal writes `codeimage.<format>`. When writing files,
stdout contains only the written image or video paths, one per line in write
order, including with `--quiet`. Sidecar paths, size and time summaries, help,
human font lists, progress, and errors go to stderr. `fonts list --json` writes
JSON to stdout. `--quiet`, CI, and non-TTY output use plain text.

| Exit code | Meaning                             |
| --------- | ----------------------------------- |
| 0         | Success                             |
| 1         | Rendering or writing failed         |
| 2         | Invalid options, presets, or inputs |

Running with no files from a terminal prints usage and exits with 2.

## Options reference

`codeimage --help` lists the render flags. The bundled
[options reference](skills/codeimage/references/options.md) covers subcommand
flags, preset JSON, themes, languages, sizes, and code fonts.

## Contributing

See [CONTRIBUTING.md](https://github.com/riccardoperra/codeimage/blob/main/packages/cli/CONTRIBUTING.md).

## License

MIT
