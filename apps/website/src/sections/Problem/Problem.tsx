import {problemCopy} from '~/content/copy';
import layout from '~/styles/layout.module.css';
import styles from './Problem.module.css';

export default function Problem() {
  return (
    <section class={styles.problem} aria-label={problemCopy.label}>
      <div class={layout.wrap}>
        <p class={styles.before}>{problemCopy.before}</p>
        <p>{problemCopy.after}</p>
      </div>
    </section>
  );
}
