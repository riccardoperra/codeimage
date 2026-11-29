import type {JSX} from 'solid-js';
import type {TokenKind} from '~/content/code';
import type {EditorTheme} from '~/content/themes';

export const tokenKinds: readonly TokenKind[] = [
  'keyword',
  'string',
  'number',
  'function',
  'type',
  'tag',
  'attribute',
  'property',
  'comment',
  'punctuation',
  'plain',
];

export function themeVars(theme: EditorTheme): JSX.CSSProperties {
  const vars: JSX.CSSProperties = {
    '--code-background': theme.background,
    '--code-foreground': theme.foreground,
    '--code-accent': theme.accent,
  };
  for (const kind of tokenKinds) vars[`--code-${kind}`] = theme.syntax[kind];
  return vars;
}
