import type {CodeLine, LineMark, LineMarks, Snippet} from './code';
import {socialSizes, type SocialSizeId} from './sizes';

export type MarkMode = 'diff' | 'highlight' | 'focus';

export type MarkModeSpec = {
  readonly label: string;
  readonly cycle: readonly LineMark[];
  readonly preset: LineMarks;
  readonly hint: string;
};

export const markModes: Readonly<Record<MarkMode, MarkModeSpec>> = {
  diff: {
    label: 'Diff',
    cycle: ['added', 'removed'],
    preset: {4: 'removed', 5: 'added'},
    hint: 'Click a line to mark it added or removed',
  },
  highlight: {
    label: 'Highlight',
    cycle: ['highlight'],
    preset: {8: 'highlight'},
    hint: 'Click a line to highlight it',
  },
  focus: {
    label: 'Focus',
    cycle: ['focus'],
    preset: {8: 'focus', 9: 'focus', 10: 'focus'},
    hint: 'Click a line to keep it in focus',
  },
};

export const markModeOrder: readonly MarkMode[] = [
  'diff',
  'highlight',
  'focus',
];

const markNames: Readonly<Record<LineMark | 'none', string>> = {
  none: 'no mark',
  added: 'marked as added',
  removed: 'marked as removed',
  highlight: 'highlighted',
  focus: 'focused',
};

export type SecretRule = 'connection-url-password' | 'aws-access-token';

export const secretRules: Readonly<
  Record<SecretRule, {readonly kind: string; readonly keepPrefix: number}>
> = {
  'connection-url-password': {
    kind: 'a password in a connection URL',
    keepPrefix: 0,
  },
  'aws-access-token': {kind: 'an AWS access key', keepPrefix: 4},
};

export type SignatureStyle = 'minimal' | 'pill' | 'card';

export type EditorLayout = 'sidebar' | 'dock';

export const annotateCopy = {
  marks: {
    title: 'Point at the line that matters.',
    body: 'Mark lines as added or removed, highlight them, or focus on them so the rest of the snippet dims. Paste a unified diff or Shiki annotations and the marks come with the code.',
    modeLabel: 'Mark type',
    linesLabel: 'Lines of counter.tsx',
    reset: 'Reset',
    line: (line: number, mark: LineMark | undefined) =>
      `Line ${line}, ${markNames[mark ?? 'none']}. Activate to change the mark.`,
  },
  alt: {
    title: 'Alt text, already written.',
    body: 'One button copies the language, file name, line range and the code itself.',
    badge: 'ALT',
    label: 'Alt text',
    copy: 'Copy alt text',
    copied: 'Copied',
    fallback: (modifier: string) => `Press ${modifier} C`,
  },
  sizes: {
    title: 'Sized for the feed.',
    body: 'Pick X, LinkedIn, Square or Open Graph. The whole window is fitted inside that exact size, so nothing is cropped when you post.',
  },
  signature: {
    title: 'Sign your work.',
    body: 'Put your handle on the image as Minimal, Pill or Card. It is saved with your presets.',
    stylesLabel: 'Signature styles',
    sample: {initials: 'RP', handle: '@riccardoperra'},
    example: {initials: 'Y', handle: '@you'},
    styles: {
      minimal: 'Minimal',
      pill: 'Pill',
      card: 'Card',
    } satisfies Record<SignatureStyle, string>,
  },
  secrets: {
    title: 'Secrets check.',
    body: 'API keys and tokens are flagged before you export, and redacted in one click.',
    warning: (kind: string) => `Looks like ${kind}`,
    redacted: 'Redacted',
    visible: (count: number) =>
      count === 1
        ? '1 possible secret visible'
        : `${count} possible secrets visible`,
    done: 'Redacted. The image shows dots.',
    redactAll: 'Redact all',
    undo: 'Undo',
    undoLabel: 'Undo the redaction',
  },
  layout: {
    title: 'Sidebar or Dock.',
    body: ['Two editor layouts, and', 'for every action.'],
    label: 'Layout',
    layouts: {sidebar: 'Sidebar', dock: 'Dock'} satisfies Record<
      EditorLayout,
      string
    >,
    commandMenu: 'Command menu',
  },
} as const;

export const signatureStyles: readonly SignatureStyle[] = [
  'minimal',
  'pill',
  'card',
];

export const editorLayouts: readonly EditorLayout[] = ['sidebar', 'dock'];

export const feedSizes: readonly SocialSizeId[] = [
  'x',
  'linkedin',
  'square',
  'og',
];

export function sizeLabel(id: SocialSizeId): string {
  const size = socialSizes[id];
  return `${size.width} × ${size.height}`;
}

export function lineText(line: CodeLine): string {
  return line.map(token => token.text).join('');
}

export function snippetText(snippet: Snippet): string {
  return snippet.lines.map(lineText).join('\n');
}

export function altText(snippet: Snippet): {head: string; code: string} {
  const count = snippet.lines.length;
  const range = count === 1 ? 'line 1' : `lines 1 to ${count}`;
  return {
    head: `${snippet.language} code, ${snippet.name}, ${range}`,
    code: snippetText(snippet),
  };
}

export function altTextValue(snippet: Snippet): string {
  const {head, code} = altText(snippet);
  return `${head}\n\n${code}`;
}

export const marksSnippet: Snippet = {
  name: 'counter.tsx',
  language: 'TypeScript',
  // oxfmt-ignore
  lines: [
    [{text: 'import', kind: 'keyword'}, {text: ' {', kind: 'punctuation'}, {text: 'createSignal', kind: 'plain'}, {text: '}', kind: 'punctuation'}, {text: ' from', kind: 'keyword'}, {text: " 'solid-js'", kind: 'string'}, {text: ';', kind: 'punctuation'}],
    [],
    [{text: 'export', kind: 'keyword'}, {text: ' function', kind: 'keyword'}, {text: ' Counter', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '  const', kind: 'keyword'}, {text: ' [', kind: 'punctuation'}, {text: 'count', kind: 'plain'}, {text: ',', kind: 'punctuation'}, {text: ' setCount', kind: 'plain'}, {text: ']', kind: 'punctuation'}, {text: ' =', kind: 'punctuation'}, {text: ' createSignal', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: '0', kind: 'number'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '  const', kind: 'keyword'}, {text: ' [', kind: 'punctuation'}, {text: 'count', kind: 'plain'}, {text: ',', kind: 'punctuation'}, {text: ' setCount', kind: 'plain'}, {text: ']', kind: 'punctuation'}, {text: ' =', kind: 'punctuation'}, {text: ' createSignal', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: '1', kind: 'number'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [],
    [{text: '  return', kind: 'keyword'}, {text: ' (', kind: 'punctuation'}],
    [{text: '    <', kind: 'punctuation'}, {text: 'button', kind: 'tag'}, {text: ' onClick', kind: 'attribute'}, {text: '=', kind: 'punctuation'}, {text: '{', kind: 'punctuation'}, {text: '(', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ' =>', kind: 'punctuation'}, {text: ' setCount', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'c', kind: 'plain'}, {text: ' =>', kind: 'punctuation'}, {text: ' c', kind: 'plain'}, {text: ' +', kind: 'punctuation'}, {text: ' 1', kind: 'number'}, {text: ')', kind: 'punctuation'}, {text: '}', kind: 'punctuation'}, {text: '>', kind: 'punctuation'}],
    [{text: '      Clicked', kind: 'plain'}, {text: ' {', kind: 'punctuation'}, {text: 'count', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: '}', kind: 'punctuation'}, {text: ' times', kind: 'plain'}],
    [{text: '    <', kind: 'punctuation'}, {text: '/button>', kind: 'plain'}],
    [{text: '  );', kind: 'plain'}],
    [{text: '}', kind: 'plain'}],
  ],
};

export const sizesSnippet: Snippet = {
  name: 'clamp.ts',
  language: 'TypeScript',
  // oxfmt-ignore
  lines: [
    [{text: 'export', kind: 'keyword'}, {text: ' function', kind: 'keyword'}, {text: ' clamp', kind: 'function'}, {text: '(', kind: 'punctuation'}],
    [{text: '  n', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' number', kind: 'type'}, {text: ',', kind: 'punctuation'}, {text: ' lo', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' number', kind: 'type'}, {text: ',', kind: 'punctuation'}, {text: ' hi', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' number', kind: 'type'}, {text: ',', kind: 'punctuation'}],
    [{text: ')', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '  return', kind: 'keyword'}, {text: ' Math', kind: 'type'}, {text: '.', kind: 'punctuation'}, {text: 'min', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'Math', kind: 'type'}, {text: '.', kind: 'punctuation'}, {text: 'max', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'n', kind: 'plain'}, {text: ',', kind: 'punctuation'}, {text: ' lo', kind: 'plain'}, {text: ')', kind: 'punctuation'}, {text: ',', kind: 'punctuation'}, {text: ' hi', kind: 'plain'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '}', kind: 'punctuation'}],
  ],
};

export const signatureSnippet: Snippet = {
  name: 'greet.ts',
  language: 'TypeScript',
  // oxfmt-ignore
  lines: [
    [{text: 'export', kind: 'keyword'}, {text: ' function', kind: 'keyword'}, {text: ' greet', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'name', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' string', kind: 'type'}, {text: ')', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '  return', kind: 'keyword'}, {text: ' `Hello,', kind: 'string'}, {text: ' ${name}!`', kind: 'string'}, {text: ';', kind: 'punctuation'}],
    [{text: '}', kind: 'punctuation'}],
    [],
    [{text: 'greet', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: "'CodeImage'", kind: 'string'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
  ],
};

export const secretsSnippet: Snippet = {
  name: 's3.ts',
  language: 'TypeScript',
  // oxfmt-ignore
  lines: [
    [{text: 'import', kind: 'keyword'}, {text: ' {', kind: 'punctuation'}, {text: 'S3Client', kind: 'type'}, {text: '}', kind: 'punctuation'}, {text: ' from', kind: 'keyword'}, {text: " '@aws-sdk/client-s3'", kind: 'string'}, {text: ';', kind: 'punctuation'}],
    [],
    [{text: 'const', kind: 'keyword'}, {text: ' db', kind: 'plain'}, {text: ' =', kind: 'punctuation'}, {text: ' sql', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: "'postgres://app:", kind: 'string'}, {text: 'hunter2', kind: 'string'}, {text: "@db/app'", kind: 'string'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [],
    [{text: 'export', kind: 'keyword'}, {text: ' const', kind: 'keyword'}, {text: ' s3', kind: 'plain'}, {text: ' =', kind: 'punctuation'}, {text: ' new', kind: 'keyword'}, {text: ' S3Client', kind: 'type'}, {text: '(', kind: 'punctuation'}, {text: '{', kind: 'punctuation'}],
    [{text: '  region', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: " 'eu-west-1'", kind: 'string'}, {text: ',', kind: 'punctuation'}],
    [{text: '  credentials', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '    accessKeyId', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: " 'AKIA", kind: 'string'}, {text: "NOTAREALKEY23456'", kind: 'string'}, {text: ',', kind: 'punctuation'}],
    [{text: '    secretAccessKey', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' env', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'AWS_SECRET_KEY', kind: 'number'}, {text: ',', kind: 'punctuation'}],
    [{text: '  }', kind: 'punctuation'}, {text: ',', kind: 'punctuation'}],
    [{text: '}', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
  ],
};

export type FlaggedSecret = {
  readonly line: number;
  readonly column: number;
  readonly length: number;
  readonly rule: SecretRule;
};

function flagSecret(
  line: number,
  parts: readonly string[],
  rule: SecretRule,
): FlaggedSecret {
  const value = parts.join('');
  const column = lineText(secretsSnippet.lines[line]).indexOf(value);
  if (column < 0) throw new Error(`No secret on line ${line + 1}`);
  return {line, column, length: value.length, rule};
}

export const flaggedSecrets: readonly FlaggedSecret[] = [
  flagSecret(2, ['hun', 'ter2'], 'connection-url-password'),
  flagSecret(7, ['AKIA', 'NOTAREALKEY', '23456'], 'aws-access-token'),
];
