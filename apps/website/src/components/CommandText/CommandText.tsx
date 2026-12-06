import {For} from 'solid-js';
import {cliPackage} from '~/core/constants';
import styles from './CommandText.module.css';

type WordKind = 'bin' | 'run' | 'flag' | 'word';

const runners = new Set(['pnpm', 'dlx', 'npx']);

function wordKind(word: string, bin: string): WordKind {
  if (word === bin) return 'bin';
  if (runners.has(word)) return 'run';
  if (word.startsWith('-') || word === '|') return 'flag';
  return 'word';
}

export function CommandText(props: {
  command: string;
  bin?: string;
  class?: string;
}) {
  const words = () => props.command.split(' ');
  return (
    <code
      class={props.class ? `${styles.command} ${props.class}` : styles.command}
    >
      <For each={words()}>
        {(word, index) => (
          <>
            {index() > 0 ? ' ' : ''}
            <span
              class={styles.word}
              data-kind={wordKind(word, props.bin ?? cliPackage)}
            >
              {word}
            </span>
          </>
        )}
      </For>
    </code>
  );
}
