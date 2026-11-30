import {textStyleProps} from '@codeui/styles/text';
import {For, type JSX} from 'solid-js';
import {NoHydration} from 'solid-js/web';
import {Button} from '~/components/Button/Button';
import {Section, sectionHeading} from '~/components/Section/Section';
import {animateCopy, animateStory} from '~/content/animate';
import {sectionCopy} from '~/content/copy';
import {editorUrl} from '~/core/constants';
import {packageManagers} from '~/core/packageManager';
import styles from './Animate.module.css';
import {buildFilm} from './filmView';
import {Film} from './Film';

function AnimateSection() {
  return (
    <Section
      {...sectionHeading(sectionCopy.animate)}
      lead={animateCopy.lead}
      size="xl"
    >
      <Film film={buildFilm(animateStory)} />
      <div class={styles.foot}>
        <Button href={editorUrl} external size="lg" variant="primary">
          {animateCopy.cta}
        </Button>
        <p class={styles.cli}>
          <span {...textStyleProps({size: 'sm', tone: 'muted'})}>
            {animateCopy.cliLabel}
          </span>
          <For each={packageManagers}>
            {manager => (
              <code class={styles.command} data-manager={manager}>
                {animateCopy.cliCommand(manager)}
              </code>
            )}
          </For>
        </p>
      </div>
    </Section>
  );
}

const ServerSection: () => JSX.Element = import.meta.env.SSR
  ? AnimateSection
  : () => undefined;

export default function Animate() {
  return (
    <NoHydration>
      <ServerSection />
    </NoHydration>
  );
}
