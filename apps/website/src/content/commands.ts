import {
  heroBackgroundIds,
  heroSizes,
  heroThemeIds,
  heroWindowStyles,
  type HeroControl,
  type HeroControls,
} from '~/sections/Hero/heroEditor';
import {backgrounds} from './backgrounds';
import {studioCopy} from './copy';
import {socialSizes} from './sizes';
import {editorThemes} from './themes';
import {codeUiUrl, editorUrl, repositoryUrl} from '~/core/constants';

export type ControlCommand = {
  [K in HeroControl]: {
    readonly kind: 'control';
    readonly control: K;
    readonly value: HeroControls[K];
    readonly label: string;
    readonly detail?: string;
  };
}[HeroControl];

export type CommandAction = 'play' | 'randomize';

export type ActionCommand = {
  readonly kind: 'action';
  readonly action: CommandAction;
  readonly label: string;
};

export type LinkCommand = {
  readonly kind: 'link';
  readonly href: string;
  readonly label: string;
  readonly detail?: string;
};

export type Command = ControlCommand | ActionCommand | LinkCommand;

export type CommandGroup = {
  readonly label: string;
  readonly commands: readonly Command[];
};

export const previewedControls: ReadonlySet<HeroControl> = new Set([
  'theme',
  'windowStyle',
  'background',
]);

export const commandMenuCopy = {
  title: 'Command menu',
  search: 'Search commands',
  placeholder: 'Search themes, windows, sizes, actions…',
  hint: '↑↓ preview · ↵ apply · esc cancel',
  list: 'Commands',
  empty: 'No matching command',
  current: 'Current',
} as const;

export const commandGroups: readonly CommandGroup[] = [
  {
    label: 'Theme',
    commands: heroThemeIds.map(value => ({
      kind: 'control',
      control: 'theme',
      value,
      label: editorThemes[value].name,
    })),
  },
  {
    label: 'Window',
    commands: heroWindowStyles.map(value => ({
      kind: 'control',
      control: 'windowStyle',
      value,
      label: studioCopy.windowStyles[value],
    })),
  },
  {
    label: 'Size',
    commands: heroSizes.map(value => {
      if (value === 'auto') {
        return {kind: 'control', control: 'size', value, label: 'Auto'};
      }
      const size = socialSizes[value];
      return {
        kind: 'control',
        control: 'size',
        value,
        label: size.label,
        detail: `${size.width} × ${size.height}`,
      };
    }),
  },
  {
    label: 'Background',
    commands: heroBackgroundIds.map(value => ({
      kind: 'control',
      control: 'background',
      value,
      label: backgrounds[value].name,
    })),
  },
  {
    label: 'Actions',
    commands: [
      {kind: 'action', action: 'play', label: 'Play the snippet'},
      {kind: 'action', action: 'randomize', label: 'Randomize'},
    ],
  },
  {
    label: 'Links',
    commands: [
      {
        kind: 'link',
        href: editorUrl,
        label: 'Open the editor',
        detail: 'app.codeimage.dev',
      },
      {kind: 'link', href: repositoryUrl, label: 'Star on GitHub'},
      {kind: 'link', href: codeUiUrl, label: 'CodeUI on GitHub'},
    ],
  },
];
