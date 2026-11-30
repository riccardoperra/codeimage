import {type AgentMode, agentsCopy} from '~/content/agents';
import {cliPackage} from '~/core/constants';
import type {SocialSizeId} from '~/content/sizes';
import {editorThemes, type EditorThemeId} from '~/content/themes';
import {
  buildTimeline,
  compose,
  effects,
  type ExportTargetId,
  type Script,
  type Step,
  type Timeline,
} from './model';
import {
  counterSnippet,
  fixDiffMarks,
  fixDiffSnippet,
  fixSnippet,
  sourceOf,
} from './snippets';

const exportTargets: Readonly<Record<SocialSizeId, ExportTargetId>> = {
  x: 'x-landscape',
  linkedin: 'linkedin-portrait',
  square: 'square',
  og: 'open-graph',
};

const cliSizes: Readonly<Record<SocialSizeId, string>> = {
  x: 'x-landscape',
  linkedin: 'linkedin-portrait',
  square: 'square',
  og: 'og',
};

const wanted: {
  readonly theme: EditorThemeId;
  readonly size: SocialSizeId;
  readonly file: string;
  readonly bytes: number;
  readonly ms: number;
} = {theme: 'dracula', size: 'x', file: 'fix.png', bytes: 61556, ms: 136};

const thinking: Step = {
  kind: 'thinking',
  effect: effects.none,
  run: 900,
  rest: 150,
};

const browser: Script = {
  mode: 'browser',
  leadIn: 700,
  revealAt: 2,
  initial: {
    image: {snippet: counterSnippet, theme: 'fleetDark', windowStyle: 'editor'},
    file: null,
  },
  steps: [
    thinking,
    {
      kind: 'tool',
      call: {tool: 'set_code', args: {code: sourceOf(fixSnippet)}},
      effect: effects.setCode(fixSnippet),
      run: 1150,
      rest: 250,
    },
    {
      kind: 'tool',
      call: {
        tool: 'apply_theme',
        args: {theme: editorThemes[wanted.theme].name},
      },
      effect: effects.applyTheme(wanted.theme),
      run: 650,
      rest: 250,
    },
    {
      kind: 'tool',
      call: {
        tool: 'set_controls',
        args: {frame_aspect_ratio: exportTargets[wanted.size]},
      },
      effect: effects.setSize(wanted.size),
      run: 650,
      rest: 250,
    },
    {
      kind: 'tool',
      call: {tool: 'export_image', args: {format: 'png'}},
      effect: effects.save({format: 'PNG', size: wanted.size}),
      run: 700,
      rest: 0,
    },
  ],
};

const command = [
  'git diff |',
  `pnpm dlx ${cliPackage}`,
  '--diff',
  `--theme ${wanted.theme}`,
  `--size ${cliSizes[wanted.size]}`,
  `-o ${wanted.file}`,
].join(' ');

const agent: Script = {
  mode: 'agent',
  leadIn: 700,
  revealAt: 3,
  initial: {image: null, file: null},
  steps: [
    thinking,
    {
      kind: 'skill',
      name: 'codeimage',
      effect: effects.none,
      run: 800,
      rest: 250,
    },
    {kind: 'command', command, effect: effects.none, run: 0, rest: 550},
    {
      kind: 'output',
      stream: 'stderr',
      text: 'stdin:9:29: stripe-access-token',
      effect: effects.none,
      run: 0,
      rest: 60,
    },
    {
      kind: 'output',
      stream: 'stderr',
      text: 'redacted 1 secret',
      effect: effects.none,
      run: 0,
      rest: 60,
    },
    {
      kind: 'output',
      stream: 'stdout',
      text: wanted.file,
      effect: compose(
        effects.render({
          snippet: fixDiffSnippet,
          marks: fixDiffMarks,
          theme: wanted.theme,
          windowStyle: 'card',
          size: wanted.size,
        }),
        effects.save({
          format: 'PNG',
          size: wanted.size,
          name: wanted.file,
          ms: wanted.ms,
        }),
      ),
      run: 0,
      rest: 60,
    },
    {
      kind: 'output',
      stream: 'stderr',
      text: `codeimage: ${wanted.file} · ${wanted.bytes} B · ${wanted.ms} ms`,
      highlight: agentsCopy.duration(wanted.ms),
      effect: effects.none,
      run: 0,
      rest: 300,
    },
    {kind: 'exit', code: 0, effect: effects.none, run: 0, rest: 0},
  ],
};

export const timelines: Readonly<Record<AgentMode, Timeline>> = {
  agent: buildTimeline(agent),
  browser: buildTimeline(browser),
};
