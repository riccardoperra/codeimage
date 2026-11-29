import {type JSX, splitProps} from 'solid-js';
import {Dynamic} from 'solid-js/web';
import styles from './Island.module.css';

export type IslandProps = {
  as?: 'div' | 'article' | 'figure' | 'aside';
  class?: string;
  children: JSX.Element;
} & Omit<JSX.HTMLAttributes<HTMLElement>, 'class' | 'children'>;

export function Island(props: IslandProps) {
  const [own, rest] = splitProps(props, ['as', 'class', 'children']);
  return (
    <Dynamic
      component={own.as ?? 'div'}
      class={own.class ? `${styles.island} ${own.class}` : styles.island}
      {...rest}
    >
      {own.children}
    </Dynamic>
  );
}
