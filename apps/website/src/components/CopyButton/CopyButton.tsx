import {createSignal, onCleanup} from 'solid-js';
import {copyButtonCopy} from '~/content/copy';
import {Button} from '../Button/Button';
import {CheckIcon, CopyIcon} from '../Icon/icons';
import styles from './CopyButton.module.css';

export type CopyButtonProps = {
  text: string;
  onCopy?: () => void;
  label?: string;
  class?: string;
};

const copiedFor = 1600;

export function CopyButton(props: CopyButtonProps) {
  const [status, setStatus] = createSignal<'copied' | 'failed'>();
  let reset: ReturnType<typeof setTimeout> | undefined;
  onCleanup(() => clearTimeout(reset));

  const copy = async () => {
    props.onCopy?.();
    try {
      await navigator.clipboard.writeText(props.text);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
    clearTimeout(reset);
    reset = setTimeout(() => setStatus(undefined), copiedFor);
  };

  const feedback = () => {
    const result = status();
    return result ? copyButtonCopy[result] : '';
  };
  return (
    <Button
      icon
      ghost
      variant="secondary"
      size="sm"
      class={props.class}
      aria-label={props.label ?? copyButtonCopy.copy}
      data-copied={status() === 'copied' ? '' : undefined}
      onClick={() => void copy()}
    >
      <span class={styles.icons}>
        <CopyIcon class={styles.copy} />
        <CheckIcon class={styles.check} />
      </span>
      <span
        class={status() === 'failed' ? styles.failure : 'sr-only'}
        aria-live="polite"
      >
        {feedback()}
      </span>
    </Button>
  );
}
