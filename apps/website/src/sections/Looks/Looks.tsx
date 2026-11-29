import {textStyleProps} from '@codeui/styles/text';
import {For} from 'solid-js';
import {Section, sectionHeading} from '~/components/Section/Section';
import {sectionCopy} from '~/content/copy';
import {looksCopy} from '~/content/looks';
import {createLooks} from './looksStore';
import {ThemesCard} from './ThemesCard';
import {WindowCard} from './WindowCard';
import styles from './Looks.module.css';

export default function Looks() {
  const looks = createLooks();
  return (
    <Section {...sectionHeading(sectionCopy.looks)}>
      <div class={styles.grid}>
        <WindowCard looks={looks} class={styles.wide} />
        <ThemesCard looks={looks} class={styles.narrow} />
        <ul class={styles.notes}>
          <For each={looksCopy.notes}>
            {note => (
              <li>
                <h3 class={styles.noteTitle}>{note.title}</h3>
                <p
                  {...textStyleProps({
                    size: 'sm',
                    tone: 'muted',
                    class: styles.noteBody,
                  })}
                >
                  {note.body}
                </p>
              </li>
            )}
          </For>
        </ul>
      </div>
    </Section>
  );
}
