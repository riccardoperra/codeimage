import type {JSX} from 'solid-js';
import styles from './ButtonMorph.module.css';

export type ButtonMorphProps = {
  done: boolean;
  idle: JSX.Element;
  confirmed: JSX.Element;
};

export function ButtonMorph(props: ButtonMorphProps) {
  return (
    <span class={styles.morph} data-done={props.done ? '' : undefined}>
      <span aria-hidden={props.done ? 'true' : undefined}>{props.idle}</span>
      <span aria-hidden={props.done ? undefined : 'true'}>
        {props.confirmed}
      </span>
    </span>
  );
}
