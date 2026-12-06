# CodeImage CLI options

Generated from the CLI definitions by `scripts/generate-skill-reference.ts`. Run `pnpm --filter=@codeimage-app/cli skill:generate` after changing a flag.

## Usage

```sh
codeimage [file...] [options]
codeimage fonts install [ids...] [--all] [--offline] | list [--json] | clean [-y]
codeimage skills [--path]
```

Each file becomes a tab. With no files, or with `-`, the command reads stdin.

## Render options

- `--output`, `-o` `<path>`: Output file, or - for stdout (default: stdout when redirected, else codeimage.png).
- `--format` `<type>`: png, jpeg, webp, or svg (default: from -o, else png). With --animate: mp4, webp, gif, or apng.
- `--ffmpeg` `<path>`: ffmpeg executable with libx264 for MP4 (default: CODEIMAGE_FFMPEG, PATH).
- `--theme` `<id>`: Theme id (default: fleetDark).
- `--lang` `<id>`: Language id for every tab (default: from the file name).
- `--lines` `<a-b>`: Render only lines a to b, numbered from a.
- `--preset` `<file>`: JSON copied with "Copy as CLI config" in the web app.
- `--scale` `<n>`: Pixel ratio, at most 3 (default: 1).
- `--help`, `-h`: Show this help.
- `--no-redact`: Keep secrets visible. By default each one is masked and listed on stderr.
- `--diff`: Read a unified diff, one tab per changed file.
- `--highlight` `<lines>`: Highlight lines such as 3-5,9; repeat to add ranges. Repeatable.
- `--focus` `<lines>`: Focus lines such as 3-5,9; repeat to add ranges. Repeatable.
- `--size` `<target>`: Export at an exact social size: x-landscape, square, linkedin-portrait, or og.
- `--signature` `<handle>`: Show a handle such as @me in a bottom corner.
- `--signature-position` `<corner>`: bottom-left or bottom-right (default: bottom-right).
- `--split-tabs`: Write one image per tab, such as out-01.png.
- `--alt`: Write alt text to <output>.alt.txt.
- `--font` `<id>`: Code font id (default: jetbrains-mono).
- `--font-file` `<path>`: Use a local TTF, OTF, WOFF or WOFF2 font.
- `--offline`: Use bundled and cached fonts; never access the network.
- `--quiet`: Suppress progress and use plain output.
- `--animate`: Write one animation that morphs each tab into the next, as .webp, .gif, .apng, or .png.
- `--hold` `<ms>`: Time each step stays still (default: 800).
- `--transition` `<ms>`: Time of each morph (default: 700).
- `--easing` `<name>`: smooth, snappy, strong, linear, or cubic-bezier(x1, y1, x2, y2) (default: smooth).
- `--fps` `<n>`: 24, 30, 50, or 60 (default: 30). GIF plays at 50 or 25.
- `--timeline` `<json>`: Animation timeline as a JSON file path, inline JSON, or - for stdin. Implies --animate.

## Subcommand options

- `codeimage fonts`: `--all`, `--json`, `--offline`, `--quiet`, `--yes`, `-y`, `--help`, `-h`
- `codeimage skills`: `--path`, `--help`, `-h`

## Formats

- Still images: `png`, `jpeg`, `webp`, `svg`. `jpg` is read as `jpeg`.
- With `--animate`: `webp`, `gif`, `apng`, `png`, `mp4`. MP4 needs ffmpeg with libx264.

## Sizes for `--size`

- `x-landscape`: 1600 x 900 px, X landscape
- `square`: 1080 x 1080 px, Square
- `linkedin-portrait`: 1080 x 1350 px, LinkedIn portrait
- `og`: 1200 x 630 px, Open Graph

## Code fonts for `--font`

- `jetbrains-mono`: Jetbrains Mono, bundled
- `fira-code`: Fira Code, downloaded on first use, or with `codeimage fonts install`
- `source-code-pro`: Source Code pro, downloaded on first use, or with `codeimage fonts install`
- `overpass-mono`: Overpass Mono, downloaded on first use, or with `codeimage fonts install`
- `cascadia-code`: Cascadia Code, downloaded on first use, or with `codeimage fonts install`
- `space-mono`: Space Mono, downloaded on first use, or with `codeimage fonts install`
- `geist-mono`: Geist Mono, downloaded on first use, or with `codeimage fonts install`
- `ibm-plex-mono`: IBM Plex Mono, downloaded on first use, or with `codeimage fonts install`
- `agave`: Agave, downloaded on first use, or with `codeimage fonts install`
- `monaspace-Argon`: Monaspace Argon, downloaded on first use, or with `codeimage fonts install`
- `monaspace-Krypton`: Monaspace Krypton, downloaded on first use, or with `codeimage fonts install`
- `monaspace-Neon`: Monaspace Neon, downloaded on first use, or with `codeimage fonts install`
- `monaspace-Radon`: Monaspace Radon, downloaded on first use, or with `codeimage fonts install`
- `monaspace-Xenon`: Monaspace Xenon, downloaded on first use, or with `codeimage fonts install`

## Themes for `--theme`

`fleetDark`, `vesper`, `tanstackDark`, `tanstackLight`, `vsCodeDark2026`, `vsCodeLight2026`, `xCodeDark`, `nightOwlTheme`, `githubDark`, `githubDarkDimmed`, `dracula`, `xCodeLight`, `materialOcean`, `synthwave84`, `poimandres`, `materialVolcano`, `oneDark`, `panda`, `aura`, `oneLight`, `materialPalenight`, `githubLight`, `moonlight`, `vitesseDark`, `duotoneSea`, `duotoneDark`, `shadeOfPurple`, `coldarkCold`, `coldarkDark`, `materialLightTheme`, `catppuccinMocha`, `catppuccinLatte`, `tokyoNight`, `tokyoNightLight`, `rosePine`, `rosePineDawn`, `kanagawa`, `gruvboxMaterialDark`, `nord`, `ayuMirage`, `ayuLight`, `vitesseLight`, `vsCodeDarkTheme`

## Languages for `--lang`

- `javascript`: Javascript
- `typescript`: Typescript
- `java`: Java
- `kotlin`: Kotlin
- `css`: Css
- `less`: Less
- `scss`: Scss
- `csharp`: C#
- `html`: Html
- `php`: PHP
- `python`: Python
- `markdown`: Markdown
- `rust`: Rust
- `cpp`: C++
- `c`: C
- `xml`: XML
- `ruby`: Ruby
- `visual-basic`: Visual Basic
- `plain-text`: Plain Text
- `json`: JSON
- `sql`: SQL
- `shell`: Shell
- `swift`: Swift
- `dockerfile`: Dockerfile
- `dart`: Dart
- `scala`: Scala
- `yaml`: Yaml
- `go`: Go
- `protobuf`: Protobuf
- `pascal`: Pascal
- `solidity`: Solidity
