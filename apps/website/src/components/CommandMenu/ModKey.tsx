import '@codeui/styles/kbd.css';
import {kbdStyleProps} from '@codeui/styles/kbd';
import {createSignal, onMount} from 'solid-js';
import styles from './CommandMenu.module.css';
import {modifierLabel} from './platform';

export type ModKeyProps = {class?: string};

export function ModKey(props: ModKeyProps) {
  const [modifier, setModifier] = createSignal('Ctrl');
  onMount(() => setModifier(modifierLabel()));
  return (
    <span
      class={props.class ? `${styles.keys} ${props.class}` : styles.keys}
      aria-hidden="true"
    >
      <kbd {...kbdStyleProps({size: 'md', variant: 'keycap'})}>
        {modifier()}
      </kbd>
      <kbd {...kbdStyleProps({size: 'md', variant: 'keycap'})}>K</kbd>
    </span>
  );
}
