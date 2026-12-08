---
name: codeimage
description: Render code screenshots, animated diffs, and short videos that show code changing step by step. Use when the user asks for an image, GIF, or video of source code for a README, docs, a social post, or a pull request.
---

# CodeImage CLI

Use `codeimage` with Node.js 24 or later. If it is unavailable on PATH, use `pnpm dlx @codeimage-app/cli` or `npx @codeimage-app/cli` in its place.

## Render the requested file

Choose the relevant code and render directly when the request is clear. Use `-o` with a descriptive file path. The extension sets the format unless `--format` is supplied. Inspect the result and return the file.

- For a still, use the requested snippet or line range. Pass `--lang` for stdin when the language is known. Use `--highlight` or `--focus` when specific lines matter.
- For a patch, pass a unified diff with `--diff`. `git diff | codeimage --diff -o changes.png` works for unstaged changes. Choose the diff the user asked to show.
- For styling and social sizes, see the [options and preset JSON reference](references/options.md). Use `--preset` for window styles, Accent wash, borders, frame styling, or a full signature.

## Make a short code video

Default to MP4 for a video. Show the code change in a few readable states. Use two states for a simple before and after, or add an intermediate state for each meaningful change. Pull states from the supplied files or diff when available. For a walkthrough, write only the intermediate steps that help explain the change.

Use the project's formatter when it helps make authored snippets readable. Prettier is a good choice for supported languages when it is already available. Format temporary render inputs consistently so unchanged lines stay identical. Preserve source excerpts when their exact wording or formatting matters.

Aim for about 4 to 8 seconds for a small change. Start with about a second to read each state, a half-second transition, and a longer final hold. Give denser code more reading time. Use `--animate` for ready-made before and after files. Use `--timeline` for authored steps or per-step timing.

```sh
codeimage --timeline - -o search.mp4 <<'JSON'
{
  "hold": 900,
  "transition": 500,
  "steps": [
    {"name": "search.ts", "code": "function matches(name: string, query: string) {\n  return name.includes(query);\n}"},
    {"code": "function matches(name: string, query: string) {\n  return name.toLowerCase().includes(query.toLowerCase());\n}"},
    {"code": "function matches(name: string, query: string) {\n  return name.toLowerCase().includes(query.trim().toLowerCase());\n}", "hold": 1600}
  ]
}
JSON
```

A timeline takes two or more steps and supplies the inputs itself. Use `code` or `file` in each step. File paths are relative to the timeline JSON file, or to the working directory for inline JSON or stdin. A step can set `name`, `language`, `hold`, `transition`, or `easing`. Keep the tab name stable for a single-file change. Timing values are in milliseconds. Use `header.mode` of `tab`, `tabs`, or `title` to control the header. Set `header.title` for title mode. The [options reference](references/options.md#render-options) lists timing ranges and FPS values. `--hold`, `--transition`, `--easing`, and `--fps` override the timeline settings.

Verify the video file itself. Use `ffprobe` when available to check that it has a video stream and the intended duration. Play the clip when pacing or layout needs a visual check. Extract a frame only for a specific visual issue that requires it or when the user asks for a still. Deliver the requested video.

## Remember a theme

Read `preferences.json` next to the installed `SKILL.md` for a saved `theme` ID. Pass it with `--theme` when the request leaves the theme open. An explicit theme or preset for this render takes precedence. A saved web project animation uses its own settings.

After a successful render with an explicitly chosen theme, create or update `preferences.json` in that installed skill folder with the theme ID, such as `{"theme":"dracula"}`. Preserve other keys. Save only a theme the user chose, and skip the write for a one-off request. The skill supplies the saved theme on future runs. When using `codeimage skills` from a package cache, save preferences only if a persistent installed skill folder is available.

## CLI constraints

- Secrets are redacted by default. Use `--no-redact` only when the user asks to show them.
- `--size` fixes the output dimensions and cannot be combined with `--scale`. `--split-tabs` and `--alt` require a file output and are for stills.
- MP4 needs ffmpeg with libx264. Use `--ffmpeg` or `CODEIMAGE_FFMPEG` to specify its path. GIF, WebP, and APNG animations render without it.
- `--offline` uses bundled or cached fonts, skips profile avatar downloads, and rejects remote frame backgrounds.
- On error, read stderr for the bad flag or field. `-o -` writes the media to stdout.
