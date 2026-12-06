import type {WindowStyle} from './code';
import type {SocialSizeId} from './sizes';

export type BadgeTone =
  | 'new'
  | 'beta'
  | 'experimental'
  | 'comingSoon'
  | 'planned'
  | 'neutral';

export type SectionId =
  | 'animate'
  | 'looks'
  | 'annotate'
  | 'export'
  | 'cli'
  | 'agents'
  | 'faq'
  | 'codeUi'
  | 'openSource';

export type SectionCopy = {
  readonly anchor: string;
  readonly heading: string;
  readonly eyebrow?: {readonly tone: BadgeTone; readonly label?: string};
};

export const badgeLabels: Readonly<
  Record<Exclude<BadgeTone, 'neutral'>, string>
> = {
  new: 'New',
  beta: 'Beta',
  experimental: 'Experimental',
  comingSoon: 'Coming soon',
  planned: 'Planned',
};

export const metaCopy = {
  siteName: 'CodeImage',
  title: 'CodeImage · Beautify your code screenshots, and animate them',
  description:
    'Paste a snippet, pick a theme and mark the lines you changed. Export an image or a video sized for X, LinkedIn or your README. Free and open source.',
  author: 'Riccardo Perra',
  ogImageAlt:
    'CodeImage. Beautify your code screenshots. And now, animate them. Beside the headline, a TypeScript snippet in a dark editor window on a gradient background.',
  ogImageWidth: 2400,
  ogImageHeight: 1260,
} as const;

export const navCopy = {
  label: 'Primary',
  skip: 'Skip to content',
  home: 'CodeImage, back to top',
  github: 'CodeImage on GitHub',
  openEditor: 'Open the editor',
  links: [
    {label: 'Animate', href: '#animate'},
    {label: 'Agents', href: '#agents'},
    {label: 'Features', href: '#features'},
    {label: 'CLI', href: '#cli'},
    {label: 'Export', href: '#export'},
    {label: 'UI Library', href: '#codeui'},
  ],
  githubLink: 'GitHub',
  switchTheme: 'Switch theme',
  switchTo: {light: 'Switch to light theme', dark: 'Switch to dark theme'},
} as const;

export const heroCopy = {
  release: 'New: code animations',
  headline: {
    first: 'Beautify your code screenshots.',
    second: 'And now, ',
    accent: 'animate them.',
  },
  sub: 'Paste a snippet, pick a theme and mark the lines you changed. Export an image or a video sized for X, LinkedIn or your README.',
  primary: 'Open the editor',
  secondary: 'Star on GitHub',
  note: 'Free and open source. No account needed.',
} as const;

export const studioCopy = {
  label: 'Live editor',
  commands: 'Commands',
  preview: 'Preview of the snippet image',
  controls: 'Snippet settings',
  openInEditor: 'Open in the editor',
  play: {idle: 'Play', forward: 'Step 2', back: 'Step 1'},
  playDescription:
    'Shows the line that opens secret review when the scan finds a match, then returns to the first step',
  theme: 'Theme',
  background: 'Background',
  window: 'Window',
  size: 'Size',
  windowStyles: {
    card: 'Card',
    editor: 'Editor',
    terminal: 'Terminal',
  } satisfies Record<WindowStyle, string>,
  sizes: {
    auto: 'Auto',
    x: 'X',
    linkedin: 'LinkedIn',
    square: 'Square',
  } satisfies Partial<Record<SocialSizeId | 'auto', string>>,
  autoReadout: 'Auto · fits the window',
  sizeReadout: (label: string, width: number, height: number) =>
    `${label} · ${width} × ${height}`,
} as const;

export const proofCopy = {
  label: 'CodeImage at a glance',
  stars: (stars: string) => `${stars} stars on GitHub`,
  starsUnknown: 'Stars on GitHub',
  license: 'MIT licensed',
  since: 'Open source since 2022',
  builtWith: 'Built with SolidJS',
} as const;

export const sectionCopy: Readonly<Record<SectionId, SectionCopy>> = {
  animate: {
    anchor: 'animate',
    heading: 'Explain a change in motion.',
    eyebrow: {tone: 'new'},
  },
  looks: {anchor: 'features', heading: 'Make it look like yours.'},
  annotate: {anchor: 'annotate', heading: 'Annotate and share.'},
  export: {
    anchor: 'export',
    heading: 'Takumi, a new export engine.',
    eyebrow: {tone: 'experimental'},
  },
  cli: {
    anchor: 'cli',
    heading: 'The same image, from your terminal.',
    eyebrow: {tone: 'new'},
  },
  agents: {
    anchor: 'agents',
    heading: 'Ready for agents, with skills, the CLI and WebMCP.',
    eyebrow: {tone: 'neutral', label: 'For agents'},
  },
  faq: {anchor: 'faq', heading: 'Questions.'},
  codeUi: {
    anchor: 'codeui',
    heading: 'UI Library',
    eyebrow: {tone: 'neutral', label: 'For developers'},
  },
  openSource: {anchor: 'open-source', heading: 'Help build CodeImage.'},
};

export const closingCopy = {
  heading: 'Try it with your own code.',
  cta: 'Open the editor',
  note: 'Free and open source. No account needed.',
} as const;

export const footerCopy = {
  copyright: '© 2026 Riccardo Perra',
  label: 'Footer',
  editor: 'Open the editor',
  signIn: 'Sign in',
  cli: 'CLI on npm',
  codeUi: 'CodeUI docs',
  github: 'GitHub',
  issues: 'Issues and feedback',
  releases: 'Releases',
  betterComments: 'Better Comments for GitHub',
} as const;

export const windowCopy = {
  prompt: (file: string) => `cat ${file}`,
  lines: (count: number) => `${count} lines`,
} as const;

export const packageManagerCopy = {
  label: 'Package manager',
} as const;

export const copyButtonCopy = {
  copy: 'Copy',
  copied: 'Copied',
} as const;
