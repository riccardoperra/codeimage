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
    terminal: {label: 'In the terminal', badge: 'comingSoon', via: 'zsh'},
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
      badge: 'planned',
      body: [
        'A skill that teaches Claude Code, Codex and Cursor when and how to call ',
        {code: 'codeimage'},
        ' is on the way.',
      ],
    },
  ] satisfies readonly AgentFact[],
} as const;
