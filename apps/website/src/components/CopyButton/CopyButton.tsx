import {createSignal, onCleanup} from 'solid-js';
import {copyButtonCopy} from '~/content/copy';
import {Button} from '../Button/Button';
import {CheckIcon, CopyIcon} from '../Icon/icons';
import styles from './CopyButton.module.css';

export type CopyButtonProps = {
  text: string;
  label?: string;
  class?: string;
};

const copiedFor = 1600;

export function CopyButton(props: CopyButtonProps) {
  const [copied, setCopied] = createSignal(false);
  let reset: ReturnType<typeof setTimeout> | undefined;
  onCleanup(() => clearTimeout(reset));

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(props.text);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(reset);
    reset = setTimeout(() => setCopied(false), copiedFor);
  };

  return (
    <Button
      icon
      ghost
      variant="secondary"
      size="sm"
      class={props.class}
      aria-label={props.label ?? copyButtonCopy.copy}
      data-copied={copied() ? '' : undefined}
      onClick={() => void copy()}
    >
      <span class={styles.icons}>
        <CopyIcon class={styles.copy} />
        <CheckIcon class={styles.check} />
      </span>
      <span class="sr-only" aria-live="polite">
        {copied() ? copyButtonCopy.copied : ''}
      </span>
    </Button>
  );
}
