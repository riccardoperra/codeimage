import {DEFAULT_ASPECT_RATIOS, SUPPORTED_LANGUAGES} from '@codeimage/config';
import {loadFontCatalog} from '@codeimage/render';
import {fileURLToPath} from 'node:url';
import {
  WINDOW_SURFACES,
  WINDOW_TYPES,
} from '../../../../apps/codeimage/src/core/configuration/windowTypes';
import {
  SIGNATURE_PLATFORMS,
  SIGNATURE_POSITIONS,
  SIGNATURE_STYLES,
} from '../../../../apps/codeimage/src/state/frame/model';
import type {FrameSignature} from '../../../../apps/codeimage/src/state/frame/model';
import {THEME_REGISTRY} from '../../../../apps/codeimage/src/state/theme/themeRegistry';
import {ARGS, FORMATS} from '../args';
import {FONT_ARGS} from '../commands/fonts';
import {SKILL_ARGS} from '../commands/skills';
import {ANIMATION_FORMATS} from '../flags/animate';
import type {FlagArg} from '../flags';
import {SIZE_TARGETS} from '../flags/size';
import {parsePreset, presetSchema} from '../snapshot';

export const OPTIONS_REFERENCE_PATH = fileURLToPath(
  new URL('../../skills/codeimage/references/options.md', import.meta.url),
);

function code(values: Iterable<string>) {
  return [...values].map(value => `\`${value}\``).join(', ');
}

function option(name: string, arg: FlagArg) {
  const names = [`--${name}`, ...(arg.alias ? [`-${arg.alias}`] : [])]
    .map(flag => `\`${flag}\``)
    .join(', ');
  const hint = 'valueHint' in arg ? arg.valueHint : undefined;
  const value = arg.type === 'string' ? ` \`<${hint ?? 'value'}>\`` : '';
  const description = (arg.description ?? '').replace(/\.?$/, '.');
  return `- ${names}${value}: ${description}${arg.multiple ? ' Repeatable.' : ''}`;
}

function subcommand(
  name: string,
  args: Record<string, {type: string; short?: string}>,
) {
  const flags = Object.entries(args).flatMap(([flag, {short}]) => [
    `--${flag}`,
    ...(short ? [`-${short}`] : []),
  ]);
  return `- \`codeimage ${name}\`: ${code(flags)}`;
}

function sizes() {
  return Object.entries(SIZE_TARGETS).map(([name, id]) => {
    const target = DEFAULT_ASPECT_RATIOS.find(
      ratio => ratio.kind === 'target' && ratio.id === id,
    );
    const [width, height] = target?.resolution ?? [0, 0];
    const alias = name === id ? '' : ` (also \`${id}\`)`;
    return `- \`${name}\`${alias}: ${width} x ${height} px, ${target?.name ?? id}`;
  });
}

function fonts() {
  return loadFontCatalog()
    .fonts.filter(font => font.role === 'code')
    .map(font => {
      const bundled = font.files.every(file => file.url === null);
      return `- \`${font.id}\`: ${font.label}, ${bundled ? 'bundled' : 'downloaded on first use, or with `codeimage fonts install`'}`;
    });
}

const presetFields = {
  frame: {
    background:
      'CSS color or gradient, `null` for the theme background, or `link:<url>` for a remote image. Remote images require network access. Browser uploads are stored as `asset:` IDs and cannot render from preset JSON alone.',
    padding: 'Nonnegative spacing around the window in pixels.',
    radius: 'Nonnegative frame corner radius in pixels.',
    visible: 'Boolean that shows the frame background.',
    opacity: 'Frame background opacity from 0 to 100.',
    exportTarget: `Optional. Use one of ${code(presetSchema.shape.frame.shape.exportTarget.unwrap().unwrap().options)} for an exact size, or \`null\` for the natural size.`,
    aspectRatio:
      'Optional saved web editor ratio such as `"16 / 9"`, or `null`. Use `exportTarget` to set the CLI canvas size.',
    signature:
      'Optional. Set `null` to omit the signature, or supply an object as described below.',
  },
  terminal: {
    type: `Optional. Use one of ${code(WINDOW_TYPES)}. The Terminal window in the web app is \`shell\`. Legacy \`terminal\` also selects it. Defaults to \`macOs\`.`,
    surface: `Optional. Use ${code(WINDOW_SURFACES)}. Accent wash is \`wash\`. Defaults to \`solid\`.`,
    borderType: '`glass`, `hairline`, or `null` to omit the custom border.',
    showHeader: 'Boolean that shows the window header.',
    accentVisible:
      'Boolean that enables the tab accent when the window style supports it.',
    alternativeTheme:
      'Boolean that enables the translucent window look and disables the tab accent.',
    shadow: 'CSS box shadow or `null`.',
    background:
      'Window background color. Use an empty string for the theme color.',
    textColor: 'Window text color. Use an empty string for the theme color.',
    showWatermark: 'Boolean that shows the CodeImage watermark.',
    showGlassReflection: 'Boolean that shows the glass reflection.',
    opacity: 'Window opacity from 0 to 100.',
  },
  editor: {
    themeId:
      'Theme ID from `--theme`. Old `fleetTheme` presets resolve to `fleetDark`.',
    fontId: 'Code font ID from `--font`.',
    fontWeight: 'Integer from 1 to 1000. Available weights depend on the font.',
    showLineNumbers:
      'Boolean that shows line numbers. `--lines` also turns them on.',
    enableLigatures: 'Boolean that enables font ligatures.',
  },
} satisfies {
  [Section in keyof Omit<typeof presetSchema.shape, 'animation'>]: Record<
    keyof (typeof presetSchema.shape)[Section]['shape'],
    string
  >;
};

const signatureFields = {
  handle: 'A nonempty handle such as `"@me"`.',
  position: `Optional. Use ${code(SIGNATURE_POSITIONS)}. Defaults to \`bottom-right\`.`,
  style: `Optional. Use ${code(SIGNATURE_STYLES)}. Defaults to \`minimal\`.`,
  platform: `Optional. Use ${code(SIGNATURE_PLATFORMS)}, or \`null\`.`,
  name: 'Optional display name for the Card style, or `null`.',
  avatar:
    'Optional. Use `profile` to fetch the public avatar for GitHub, Bluesky, or Mastodon in the Card style. Missing, offline, and browser-uploaded avatars fall back to initials. `null` also uses initials.',
  profile:
    'Optional profile address for the avatar when it differs from the handle, or `null`.',
  savedId:
    'Optional ID of the saved web signature, or `null`. It has no effect on the rendered signature.',
} satisfies Record<keyof FrameSignature, string>;

function presets() {
  const example = `{
  "frame": {
    "background": "linear-gradient(135deg, #667eea, #764ba2)",
    "padding": 48,
    "radius": 12,
    "visible": true,
    "opacity": 100,
    "signature": {"handle": "@me", "style": "pill", "position": "bottom-center"}
  },
  "terminal": {
    "type": "card",
    "surface": "wash",
    "borderType": "hairline",
    "showHeader": true,
    "accentVisible": true,
    "alternativeTheme": false,
    "shadow": null,
    "background": "#282a36",
    "textColor": "#f8f8f2",
    "showWatermark": true,
    "showGlassReflection": false,
    "opacity": 100
  },
  "editor": {
    "themeId": "dracula",
    "fontId": "jetbrains-mono",
    "fontWeight": 400,
    "showLineNumbers": true,
    "enableLigatures": true
  }
}`;
  parsePreset(example);
  return [
    '## Preset JSON',
    '',
    'Use **Copy as CLI config** in the CodeImage preset menu and save the JSON as a file, or write your own. Pass the file with `--preset`. The `frame`, `terminal`, and `editor` objects are required. Supply each field unless it is marked optional.',
    '',
    'Save this example as `card-wash.json` to render a Card window with Accent wash, a Hairline border, and a centered pill signature.',
    '',
    '```json',
    example,
    '```',
    '',
    '```sh',
    'codeimage example.ts --preset card-wash.json --offline -o example.png',
    '```',
    '',
    ...Object.entries({
      ...presetFields,
      'frame.signature': signatureFields,
    }).flatMap(([section, fields]) => [
      `### \`${section}\``,
      '',
      '| Field | Value |',
      '| --- | --- |',
      ...Object.entries(fields).map(
        ([field, detail]) => `| \`${field}\` | ${detail} |`,
      ),
      '',
    ]),
    '### Animation settings',
    '',
    'An optional `animation` object sets `fps`, `easing`, `transitionMs`, and `header` (`mode` of `tab`, `tabs`, or `title`, with a `title` string for title mode). Its `steps` array supplies `holdMs` and `transition` (`ms` and `easing`) to input steps in order. Timeline settings take precedence over preset animation settings. The timing flags take precedence over both.',
    '',
    'You can also pass a saved web project JSON as the only input to `--animate`. It supplies the tabs, styles, and animation settings. Project input cannot be combined with `--preset`, `--theme`, `--lines`, or `--lang`.',
    '',
    '### Flag precedence',
    '',
    '- `--theme` replaces the theme, frame background, window background, and window text color.',
    '- `--font` replaces the preset font. `--font-file` uses a local font and cannot be combined with `--font`.',
    '- `--size` replaces the preset export target. An export target fixes the pixel dimensions. `--size` and `--scale` cannot be combined.',
    '- `--signature` replaces the handle and keeps the preset style and platform. Changing the handle resets the saved name, avatar, and profile. `--signature-position` overrides the position when a signature is set.',
    '',
  ];
}

export function renderOptionsReference() {
  return [
    '# CodeImage CLI options',
    '',
    'Generated by `scripts/generate-skill-reference.ts`. Run `pnpm --filter=@codeimage-app/cli skill:generate` after changing flags, preset fields, or option values.',
    '',
    '## Usage',
    '',
    '```sh',
    'codeimage [file...] [options]',
    'codeimage fonts install [ids... | --all] [--offline] [--quiet]',
    'codeimage fonts list [--json] [--quiet]',
    'codeimage fonts clean [--yes | -y] [--quiet]',
    'codeimage skills [--path]',
    '```',
    '',
    'Each file becomes a tab. With no files, or with `-`, the command reads stdin. Use `-` at most once.',
    '',
    '## Render options',
    '',
    ...Object.entries(ARGS).map(([name, arg]) => option(name, arg)),
    '',
    'Custom easing also accepts four comma-separated coordinates without `cubic-bezier()`. The x coordinates must be between 0 and 1. The y coordinates are clamped to that range.',
    '',
    '## Subcommand options',
    '',
    subcommand('fonts', FONT_ARGS),
    '- `fonts install` accepts font IDs or `--all`, which includes fallback fonts. With `--offline`, it checks the cache. With neither IDs nor `--all`, it opens a picker in an interactive terminal.',
    '- `fonts list --json` writes the font inventory to stdout. The human-readable list goes to stderr.',
    '- `fonts clean` clears the font cache. `--yes` or `-y` skips the interactive prompt.',
    subcommand('skills', SKILL_ARGS),
    '- `skills` prints the bundled skill and this reference. `--path` prints their folder.',
    '',
    ...presets(),
    '## Formats',
    '',
    `- Still images: ${code(FORMATS)}. \`jpg\` is read as \`jpeg\`.`,
    `- With \`--animate\`: ${code([...ANIMATION_FORMATS.keys(), 'mp4'])}. \`png\` is an alias for \`apng\`. MP4 needs ffmpeg with libx264.`,
    '',
    '## Sizes for `--size`',
    '',
    ...sizes(),
    '',
    '## Code fonts for `--font`',
    '',
    'The `--font` flag accepts these IDs without regard to case. Set `CODEIMAGE_CACHE_DIR` to change the font cache location.',
    '',
    ...fonts(),
    '',
    '## Themes for `--theme`',
    '',
    code(THEME_REGISTRY.map(theme => theme.id)),
    '',
    '## Languages for `--lang`',
    '',
    ...SUPPORTED_LANGUAGES.map(
      language => `- \`${language.id}\`: ${language.label}`,
    ),
    '',
  ].join('\n');
}
