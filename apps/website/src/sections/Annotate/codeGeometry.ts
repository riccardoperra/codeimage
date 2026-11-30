import {
  codeInset,
  lineHeight,
  windowChrome,
} from '~/components/CodeWindow/metrics';
import type {WindowStyle} from '~/content/code';

export const lineBox = `${lineHeight}em`;

export function lineTop(windowStyle: WindowStyle, line: number): string {
  const chrome = windowChrome[windowStyle];
  return `${chrome.bar + chrome.prompt + chrome.codeTop + line * lineHeight}em`;
}

export function columnLeft(column: number): string {
  return `calc(${codeInset}em + ${column}ch)`;
}
