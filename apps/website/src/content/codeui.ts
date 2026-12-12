import type {PackageManager} from '~/core/packageManager';
import type {RichText} from './richText';

export type KitBadge = {
  readonly label: string;
  readonly tone: 'info' | 'warning' | 'success' | 'danger';
  readonly variant: 'soft' | 'outline';
};

export type KitTab = {
  readonly id: string;
  readonly label: string;
  readonly body: string;
};

export const codeUiCopy = {
  lead: [
    'CodeUI is the open source UI kit behind the editor. ',
    {code: '@codeui/solid'},
    ' has the components for Solid 2. ',
    {code: '@codeui/styles'},
    ' is the same design as plain CSS, for any framework. Expect breaking changes before 1.0.',
  ] satisfies RichText,
  packages: [
    {name: '@codeui/solid', tag: 'Solid 2'},
    {name: '@codeui/styles', tag: 'Plain CSS'},
  ],
  install: (manager: PackageManager, pkg: 'solid' | 'styles') =>
    `${manager === 'npm' ? 'npm install' : 'pnpm add'} @codeui/${pkg}`,
  copyInstall: 'Copy the install command',
  componentsLabel: 'Components',
  componentTotal: 41,
  more: (count: number) => `+ ${count} more`,
  components: [
    'Button',
    'Segmented control',
    'Text field',
    'Select',
    'Checkbox',
    'Switch',
    'Kbd',
    'Tooltip',
    'Tabs',
    'Badge',
  ],
  proof: [
    'This page is styled with ',
    {code: '@codeui/styles'},
    '.',
  ] satisfies RichText,
  docs: 'Read the CodeUI docs',
  github: 'CodeUI on GitHub',
  specimen: {
    label: 'CodeUI components',
    buttons: {primary: 'Export', secondary: 'Copy'},
    filter: {
      label: 'Theme filter',
      options: [
        {value: 'all', label: 'All'},
        {value: 'dark', label: 'Dark'},
        {value: 'light', label: 'Light'},
      ],
    },
    search: {label: 'Search themes', placeholder: 'Search themes…'},
    font: {
      label: 'Font',
      options: ['JetBrains Mono', 'Fira Code', 'Source Code Pro'],
    },
    lineNumbers: 'Line numbers',
    signature: 'Signature',
    shortcut: {mac: '⌘', other: 'Ctrl', key: 'K'},
    tooltip: {
      idle: 'Copy',
      done: 'Copied',
      label: 'Copy the @codeui/styles install command',
    },
    tabs: {
      label: 'Sections',
      items: [
        {id: 'frame', label: 'Frame', body: 'Background, padding and size.'},
        {id: 'window', label: 'Window', body: 'Style, accent and border.'},
        {id: 'code', label: 'Code', body: 'Theme, font and line numbers.'},
      ] satisfies readonly KitTab[],
    },
    badges: [
      {label: 'New', tone: 'info', variant: 'soft'},
      {label: 'Beta', tone: 'warning', variant: 'outline'},
      {label: 'Added', tone: 'success', variant: 'soft'},
      {label: 'Removed', tone: 'danger', variant: 'soft'},
    ] satisfies readonly KitBadge[],
  },
} as const;
