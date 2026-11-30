import {cliPackage, skillSource} from '~/core/constants';
import {type PackageManager, runPackage} from '~/core/packageManager';
import type {BadgeTone} from './copy';
import type {RichText} from './richText';

export type AgentMode = 'browser' | 'terminal';

export type AgentFact = {
  readonly title: string;
  readonly body: RichText;
  readonly link?: {readonly label: string};
};

export type AgentPrompt = 'image' | 'animation';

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
  ] satisfies readonly AgentFact[],
  setup: {
    title: 'Set up your agent.',
    hint: 'The CLI ships a skill that teaches Claude Code, Codex, Cursor and other agents when and how to call it. Pick one way.',
    note: 'Swap ./app.ts for any file in your project. MP4 needs ffmpeg; ask for a GIF without it.',
    install: {
      title: 'Install the skill',
      body: [
        'It asks which agents to set up, and whether to install in this project or for every project. Add ',
        {code: '-g'},
        ' to skip straight to every project.',
      ] satisfies RichText,
      command: (manager: PackageManager) =>
        `${runPackage(manager, 'skills')} add ${skillSource}`,
      copy: 'Copy the install command',
      followUp: [
        'Then ask for an image or a video, or type ',
        {code: '/codeimage'},
        ' in Claude Code.',
      ] satisfies RichText,
    },
    ask: {
      title: 'Or just ask',
      body: [
        'Nothing to install. The prompt has your agent read the skill first.',
      ] satisfies RichText,
      label: 'Prompt',
    },
    prompts: [
      {
        id: 'image',
        label: 'Image',
        text: (manager: PackageManager) =>
          `Run \`${runPackage(manager, cliPackage)} skills\` and follow it. Then make an image of ./app.ts in the VSCode Dark 2026 theme, sized for X.`,
        copy: 'Copy the image prompt',
      },
      {
        id: 'animation',
        label: 'Animation',
        text: (manager: PackageManager) =>
          `Run \`${runPackage(manager, cliPackage)} skills\` and follow it. Then make an MP4 that refactors ./app.ts in 4 steps.`,
        copy: 'Copy the animation prompt',
      },
    ],
  },
} as const;
