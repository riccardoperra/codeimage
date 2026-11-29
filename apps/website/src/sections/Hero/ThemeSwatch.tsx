import {Show} from 'solid-js';
import type {EditorTheme} from '~/content/themes';
import styles from './ThemeSwatch.module.css';

export type ThemeSwatchProps = {theme: EditorTheme; detailed?: boolean};

export function ThemeSwatch(props: ThemeSwatchProps) {
  return (
    <Show
      when={props.detailed}
      fallback={
        <span
          class={styles.icon}
          style={{
            '--swatch-frame': props.theme.frame,
            '--swatch-background': props.theme.background,
          }}
          aria-hidden="true"
        >
          <i />
        </span>
      }
    >
      <span
        class={styles.window}
        style={{
          '--swatch-background': props.theme.background,
          '--swatch-keyword': props.theme.syntax.keyword,
          '--swatch-function': props.theme.syntax.function,
          '--swatch-type': props.theme.syntax.type,
          '--swatch-string': props.theme.syntax.string,
          '--swatch-property': props.theme.syntax.property,
          '--swatch-number': props.theme.syntax.number,
          '--swatch-comment': props.theme.syntax.comment,
        }}
        aria-hidden="true"
      >
        <span>
          <i />
          <i />
        </span>
        <span>
          <i />
          <i />
        </span>
        <span>
          <i />
          <i />
        </span>
        <span>
          <i />
        </span>
      </span>
    </Show>
  );
}
