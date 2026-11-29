import {createMemo, type JSX} from 'solid-js';
import type {
  Border,
  LineMarks,
  Snippet,
  Surface,
  TokenKind,
  WindowStyle,
} from '~/content/code';
import {windowCopy} from '~/content/copy';
import type {EditorTheme} from '~/content/themes';
import styles from './CodeWindow.module.css';
import {
  codeInset,
  gutterWidth,
  lineHeight,
  snippetColumns,
  windowChrome,
} from './metrics';
import {CodeLines} from './CodeLines';
import {buildScene} from './scene';

export type CodeWindowProps = {
  snippet: Snippet;
  steps?: readonly Snippet[];
  theme: EditorTheme;
  windowStyle: WindowStyle;
  surface: Surface;
  border: Border;
  marks?: LineMarks;
  lineNumbers?: boolean;
  label?: string;
  class?: string;
};

const tokenKinds: readonly TokenKind[] = [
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

function themeVars(theme: EditorTheme): JSX.CSSProperties {
  const vars: JSX.CSSProperties = {
    '--code-background': theme.background,
    '--code-foreground': theme.foreground,
    '--code-accent': theme.accent,
  };
  for (const kind of tokenKinds) vars[`--code-${kind}`] = theme.syntax[kind];
  return vars;
}

export function CodeWindow(props: CodeWindowProps) {
  const scene = createMemo(() => buildScene(props.steps ?? [props.snippet]));
  const step = createMemo(() =>
    Math.max(0, scene().steps.indexOf(props.snippet)),
  );
  const lineCount = () => props.snippet.lines.length;
  const vars = (): JSX.CSSProperties => {
    const chrome = windowChrome[props.windowStyle];
    return {
      ...themeVars(props.theme),
      '--bar-height': `${chrome.bar}em`,
      '--prompt-height': `${chrome.prompt}em`,
      '--code-top': `${chrome.codeTop}em`,
      '--code-bottom': `${chrome.codeBottom}em`,
      '--status-height': `${chrome.status}em`,
      '--code-inset': `${codeInset}em`,
      '--gutter-width': props.lineNumbers ? `${gutterWidth}em` : '0em',
      '--line-height': lineHeight,
      '--columns': snippetColumns(props.snippet),
      '--lines': lineCount(),
    };
  };

  return (
    <div
      class={props.class ? `${styles.window} ${props.class}` : styles.window}
      data-window-style={props.windowStyle}
      data-surface={props.surface}
      data-border={props.border}
      style={vars()}
      role={props.label ? 'img' : undefined}
      aria-label={props.label}
      aria-hidden={props.label ? undefined : 'true'}
    >
      <div class={styles.bar}>
        <span class={styles.dots}>
          <i />
          <i />
          <i />
        </span>
        <span class={styles.tab}>
          <i class={styles.tabIcon} />
          {props.snippet.name}
        </span>
        <span class={styles.title}>{props.snippet.name}</span>
        <span class={styles.language}>{props.snippet.language}</span>
      </div>
      <div class={styles.prompt}>
        <span>
          <i class={styles.chevron} />
          {windowCopy.prompt(props.snippet.name)}
        </span>
      </div>
      <CodeLines
        scene={scene()}
        step={step()}
        lineCount={lineCount()}
        marks={props.marks}
        lineNumbers={props.lineNumbers}
      />
      <div class={styles.status}>
        <span class={styles.statusLanguage}>
          <i />
          {props.snippet.language}
        </span>
        <span>{windowCopy.lines(lineCount())}</span>
      </div>
    </div>
  );
}
