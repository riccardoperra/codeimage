import type {Snippet, WindowStyle} from '~/content/code';

type WindowChrome = {
  readonly bar: number;
  readonly prompt: number;
  readonly codeTop: number;
  readonly codeBottom: number;
  readonly status: number;
};

const px = (value: number) => value / 14;

export const lineHeight = 1.65;
export const codeInset = px(20);
export const gutterWidth = 2 * 0.6 + px(16);
const monoAdvance = 0.6;

export const windowChrome: Readonly<Record<WindowStyle, WindowChrome>> = {
  card: {bar: px(44), prompt: 0, codeTop: px(2), codeBottom: px(20), status: 0},
  editor: {
    bar: px(40),
    prompt: 0,
    codeTop: px(16),
    codeBottom: px(20),
    status: px(26),
  },
  terminal: {
    bar: px(38),
    prompt: px(14) + px(13) * lineHeight,
    codeTop: px(8),
    codeBottom: px(20),
    status: 0,
  },
};

export type WindowMetrics = {readonly width: number; readonly height: number};

export function snippetColumns(snippet: Snippet): number {
  return Math.max(
    0,
    ...snippet.lines.map(line =>
      line.reduce((length, token) => length + token.text.length, 0),
    ),
  );
}

export type MetricsOptions = {
  readonly lineNumbers?: boolean;
  readonly statusBar?: boolean;
};

export function windowMetrics(
  snippet: Snippet,
  windowStyle: WindowStyle,
  options: MetricsOptions = {},
): WindowMetrics {
  const chrome = windowChrome[windowStyle];
  const gutter = options.lineNumbers ? gutterWidth : 0;
  const status = options.statusBar === false ? 0 : chrome.status;
  return {
    width: snippetColumns(snippet) * monoAdvance + gutter + 2 * codeInset,
    height:
      chrome.bar +
      chrome.prompt +
      chrome.codeTop +
      snippet.lines.length * lineHeight +
      chrome.codeBottom +
      status,
  };
}
