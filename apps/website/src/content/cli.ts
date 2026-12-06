import {cliPackage} from '~/core/constants';
import {type PackageManager, runPackage} from '~/core/packageManager';
import type {BandMarks, Snippet, WindowStyle} from './code';
import type {RichText} from './richText';
import type {SocialSizeId} from './sizes';
import type {EditorThemeId} from './themes';

export const exampleSnippet: Snippet = {
  name: 'example.ts',
  language: 'TypeScript',
  // oxfmt-ignore
  lines: [
    [{text: 'export', kind: 'keyword'}, {text: ' function', kind: 'keyword'}, {text: ' readingTime', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'text', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' string', kind: 'type'}, {text: ')', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '  const', kind: 'keyword'}, {text: ' words', kind: 'plain'}, {text: ' =', kind: 'punctuation'}, {text: ' text', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'trim', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: '.', kind: 'punctuation'}, {text: 'split', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: '/\\s+/', kind: 'string'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '  const', kind: 'keyword'}, {text: ' minutes', kind: 'plain'}, {text: ' =', kind: 'punctuation'}, {text: ' words', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'length', kind: 'plain'}, {text: ' /', kind: 'punctuation'}, {text: ' 200', kind: 'number'}, {text: ';', kind: 'punctuation'}],
    [{text: '  return', kind: 'keyword'}, {text: ' Math', kind: 'type'}, {text: '.', kind: 'punctuation'}, {text: 'max', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: '1', kind: 'number'}, {text: ',', kind: 'punctuation'}, {text: ' Math', kind: 'type'}, {text: '.', kind: 'punctuation'}, {text: 'ceil', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'minutes', kind: 'plain'}, {text: ')', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '}', kind: 'punctuation'}],
  ],
};

export const changesSnippet: Snippet = {
  name: 'example.ts',
  language: 'TypeScript',
  // oxfmt-ignore
  lines: [
    [{text: 'export', kind: 'keyword'}, {text: ' function', kind: 'keyword'}, {text: ' readingTime', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'text', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' string', kind: 'type'}, {text: ')', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '  const', kind: 'keyword'}, {text: ' words', kind: 'plain'}, {text: ' =', kind: 'punctuation'}, {text: ' text', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'split', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: "' '", kind: 'string'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '  const', kind: 'keyword'}, {text: ' words', kind: 'plain'}, {text: ' =', kind: 'punctuation'}, {text: ' text', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'trim', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: '.', kind: 'punctuation'}, {text: 'split', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: '/\\s+/', kind: 'string'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '  const', kind: 'keyword'}, {text: ' minutes', kind: 'plain'}, {text: ' =', kind: 'punctuation'}, {text: ' words', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'length', kind: 'plain'}, {text: ' /', kind: 'punctuation'}, {text: ' 200', kind: 'number'}, {text: ';', kind: 'punctuation'}],
    [{text: '  return', kind: 'keyword'}, {text: ' Math', kind: 'type'}, {text: '.', kind: 'punctuation'}, {text: 'max', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: '1', kind: 'number'}, {text: ',', kind: 'punctuation'}, {text: ' Math', kind: 'type'}, {text: '.', kind: 'punctuation'}, {text: 'ceil', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'minutes', kind: 'plain'}, {text: ')', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '}', kind: 'punctuation'}],
  ],
};

export const afterSnippet: Snippet = {
  name: 'after.ts',
  language: 'TypeScript',
  // oxfmt-ignore
  lines: [
    [{text: 'async', kind: 'keyword'}, {text: ' function', kind: 'keyword'}, {text: ' getUser', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'id', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' string', kind: 'type'}, {text: ')', kind: 'punctuation'}, {text: ':', kind: 'punctuation'}, {text: ' Promise', kind: 'type'}, {text: '<', kind: 'punctuation'}, {text: 'User', kind: 'type'}, {text: '>', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '  const', kind: 'keyword'}, {text: ' res', kind: 'plain'}, {text: ' =', kind: 'punctuation'}, {text: ' await', kind: 'keyword'}, {text: ' fetch', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: '`/users/${id}`', kind: 'string'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '  return', kind: 'keyword'}, {text: ' res', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'json', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '}', kind: 'punctuation'}],
  ],
};

export type CliOutput = {
  readonly file: string;
  readonly format: 'PNG' | 'GIF';
  readonly snippet: Snippet;
  readonly windowStyle: WindowStyle;
  readonly marks?: BandMarks;
  readonly focus?: readonly number[];
  readonly size?: SocialSizeId;
  readonly signature?: string;
  readonly steps?: readonly [string, string, string];
};

export type CliCommand = {
  readonly id: string;
  readonly label: string;
  readonly args: string;
  readonly pipe?: string;
  readonly output: CliOutput;
};

export const cliTheme: EditorThemeId = 'fleetDark';

export const cliSnippets: readonly Snippet[] = [
  exampleSnippet,
  changesSnippet,
  afterSnippet,
];

export const cliCommands: readonly CliCommand[] = [
  {
    id: 'file',
    label: 'A file to an image.',
    args: 'src/example.ts -o example.png',
    output: {
      file: 'example.png',
      format: 'PNG',
      snippet: exampleSnippet,
      windowStyle: 'card',
    },
  },
  {
    id: 'diff',
    label: 'Your diff, marked.',
    pipe: 'git diff |',
    args: '--diff -o changes.png',
    output: {
      file: 'changes.png',
      format: 'PNG',
      snippet: changesSnippet,
      windowStyle: 'editor',
      marks: {2: 'removed', 3: 'added'},
    },
  },
  {
    id: 'focus',
    label: 'Focus and highlight.',
    args: 'src/example.ts --focus 3-5 --highlight 4 -o focused.png',
    output: {
      file: 'focused.png',
      format: 'PNG',
      snippet: exampleSnippet,
      windowStyle: 'card',
      focus: [3, 4, 5],
      marks: {4: 'highlight'},
    },
  },
  {
    id: 'social',
    label: 'Sized and signed for X.',
    args: 'src/example.ts --size x-landscape --signature @you -o social.png',
    output: {
      file: 'social.png',
      format: 'PNG',
      snippet: exampleSnippet,
      windowStyle: 'card',
      size: 'x',
      signature: '@you',
    },
  },
  {
    id: 'animate',
    label: 'Two files, one animation.',
    args: 'before.ts after.ts --animate -o change.gif',
    output: {
      file: 'change.gif',
      format: 'GIF',
      snippet: afterSnippet,
      windowStyle: 'editor',
      steps: ['before.ts', 'Smooth', 'after.ts'],
    },
  },
];

export const initialCliCommand = 3;

export const commandLine = (entry: CliCommand, manager: PackageManager) =>
  [entry.pipe, runPackage(manager, cliPackage), entry.args]
    .filter(Boolean)
    .join(' ');

export const cliCopy = {
  lead: [
    {code: 'codeimage'},
    ' renders in Node 24 with no browser and redacts secrets by default. Copy a preset from the web app as JSON and pass it with ',
    {code: '--preset'},
    '.',
  ] satisfies RichText,
  terminal: 'Terminal',
  shell: 'zsh',
  commands: 'Commands',
  foot: 'Use it in CI, docs builds and scripts.',
  copy: (label: string) => `Copy the command: ${label}`,
  output: 'Output',
  preview: (file: string) => `Preview of ${file}`,
  pixels: (width: number, height: number) => `${width} × ${height}`,
} as const;
