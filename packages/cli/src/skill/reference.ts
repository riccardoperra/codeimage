import {DEFAULT_ASPECT_RATIOS, SUPPORTED_LANGUAGES} from '@codeimage/config';
import {loadFontCatalog} from '@codeimage/render';
import {fileURLToPath} from 'node:url';
import {THEME_REGISTRY} from '../../../../apps/codeimage/src/state/theme/themeRegistry';
import {ARGS, FORMATS} from '../args';
import {FONT_ARGS} from '../commands/fonts';
import {SKILL_ARGS} from '../commands/skills';
import {ANIMATION_FORMATS} from '../flags/animate';
import type {FlagArg} from '../flags';
import {SIZE_TARGETS} from '../flags/size';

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
    return `- \`${name}\`: ${width} x ${height} px, ${target?.name ?? id}`;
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

export function renderOptionsReference() {
  return [
    '# CodeImage CLI options',
    '',
    'Generated from the CLI definitions by `scripts/generate-skill-reference.ts`. Run `pnpm --filter=@codeimage-app/cli skill:generate` after changing a flag.',
    '',
    '## Usage',
    '',
    '```sh',
    'codeimage [file...] [options]',
    'codeimage fonts install [ids...] [--all] [--offline] | list [--json] | clean [-y]',
    'codeimage skills [--path]',
    '```',
    '',
    'Each file becomes a tab. With no files, or with `-`, the command reads stdin.',
    '',
    '## Render options',
    '',
    ...Object.entries(ARGS).map(([name, arg]) => option(name, arg)),
    '',
    '## Subcommand options',
    '',
    subcommand('fonts', FONT_ARGS),
    subcommand('skills', SKILL_ARGS),
    '',
    '## Formats',
    '',
    `- Still images: ${code(FORMATS)}. \`jpg\` is read as \`jpeg\`.`,
    `- With \`--animate\`: ${code([...ANIMATION_FORMATS.keys(), 'mp4'])}. MP4 needs ffmpeg with libx264.`,
    '',
    '## Sizes for `--size`',
    '',
    ...sizes(),
    '',
    '## Code fonts for `--font`',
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
