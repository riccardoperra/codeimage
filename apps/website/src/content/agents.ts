import {cliPackage} from '~/core/constants';
import type {BadgeTone} from './copy';
import type {RichText} from './richText';

export type AgentMode = 'browser' | 'terminal';

export type AgentFact = {
  readonly title: string;
  readonly body: RichText;
  readonly badge?: BadgeTone;
  readonly link?: {readonly label: string};
};

export const agentModes: readonly AgentMode[] = ['browser', 'terminal'];

export const agentsCopy = {
  lead: 'Ask your coding agent for an image of the change it just made. It can drive the web editor or run the CLI.',
  demo: 'An agent makes a code image',
  request: 'Make an image of the fix I just made, in Dracula, sized for X.',
  you: 'You',
  agent: 'Agent',
  modesLabel: 'How the agent reaches CodeImage',
  modes: {
    browser: {label: 'In the browser', badge: 'experimental', via: 'WebMCP'},
    terminal: {label: 'In the terminal', badge: 'new', via: 'zsh'},
  } satisfies Record<AgentMode, {label: string; badge: BadgeTone; via: string}>,
  steps: {browser: 'Tool calls', terminal: 'Command and output'},
  control: {play: 'Play', pause: 'Pause', replay: 'Replay'},
  status: {running: 'running', done: 'done', pending: 'not run yet'},
  exit: (code: number) => `exit ${code}`,
  downloaded: 'Downloaded',
  pixels: (width: number, height: number) => `${width} × ${height}`,
  noImage: 'No image yet',
  image: (name: string, theme: string, size: string) =>
    `Code image of ${name} in ${theme}, ${size}`,
  freeSize: 'free size',
  facts: [
    {
      title: 'Tools in the editor.',
      body: [
        'The web editor registers its tools with the browser’s agent through WebMCP, a W3C draft that Chrome is previewing.',
      ],
    },
    {
      title: 'A CLI built for scripts.',
      body: [
        'Paths on stdout, progress on stderr, exit codes 0, 1 or 2. ',
        {code: '--offline'},
        ' disables all network access, and secrets are redacted by default.',
      ],
      link: {label: 'Read the CLI docs'},
    },
    {
      title: 'A skill for your agent.',
      badge: 'new',
      body: [
        'The CLI ships a skill that teaches Claude Code, Codex and Cursor when and how to call it. ',
        {code: `pnpm dlx ${cliPackage} skills`},
        ' prints it.',
      ],
    },
  ] satisfies readonly AgentFact[],
  tryIt: {
    title: 'Try it with your agent.',
    hint: 'Paste one into Claude Code, Codex or Cursor. Swap ./app.ts for any file in your project. MP4 needs ffmpeg; ask for a GIF without it.',
    prompts: [
      {
        label: 'An image',
        text: `Run \`pnpm dlx ${cliPackage} skills\` and follow it. Then make an image of ./app.ts in the VSCode Dark 2026 theme, sized for X.`,
        copy: 'Copy the image prompt',
      },
      {
        label: 'An animation',
        text: `Run \`pnpm dlx ${cliPackage} skills\` and follow it. Then make an MP4 that refactors ./app.ts in 4 steps.`,
        copy: 'Copy the animation prompt',
      },
    ],
  },
} as const;
