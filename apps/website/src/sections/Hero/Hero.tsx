import {badgeStyleProps, label as badgeLabelClass} from '@codeui/styles/badge';
import {textStyleProps} from '@codeui/styles/text';
import {For, type JSX, onCleanup, onMount} from 'solid-js';
import {Button} from '~/components/Button/Button';
import {ArrowDownIcon, GitHubIcon} from '~/components/Icon/icons';
import {heroCopy, sectionCopy} from '~/content/copy';
import {editorUrl, repositoryUrl} from '~/core/constants';
import {cssDuration} from '~/core/cssTokens';
import type {RepositoryStars} from '~/core/repositoryStats';
import layout from '~/styles/layout.module.css';
import {ProofStrip} from '../ProofStrip/ProofStrip';
import styles from './Hero.module.css';
import type {HeroEditor} from './heroEditor';
import {Studio} from './Studio';

export type HeroProps = {
  editor: HeroEditor;
  stars: RepositoryStars;
  commands?: JSX.Element;
};

const wordsOf = (text: string) => text.trim().split(' ');

function AnimatedWords(props: {text: string; from?: number}) {
  return (
    <For each={wordsOf(props.text)}>
      {(word, index) => (
        <>
          {index() > 0 ? ' ' : ''}
          <span
            class={styles.word}
            style={{'--i': (props.from ?? 0) + index()}}
          >
            {word}
          </span>
        </>
      )}
    </For>
  );
}

export function Hero(props: HeroProps) {
  let accent: HTMLElement | undefined;

  onMount(() => {
    const reveal = accent?.firstElementChild?.getAnimations()[0];
    const revealDelay = reveal?.effect?.getTiming().delay ?? 0;
    const pause = cssDuration('--cui-motion-duration-normal');
    const elapsed = Number(reveal?.currentTime ?? 0);
    const timer = setTimeout(
      props.editor.release,
      Math.max(0, revealDelay + pause - elapsed),
    );
    onCleanup(() => clearTimeout(timer));
  });

  return (
    <section
      id="top"
      class={`${layout.wrap} ${styles.hero}`}
      aria-labelledby="hero-title"
    >
      <div class={styles.copy}>
        <a
          {...badgeStyleProps({
            size: 'md',
            tone: 'info',
            variant: 'soft',
            class: styles.release,
          })}
          href={`#${sectionCopy.animate.anchor}`}
        >
          <span class={badgeLabelClass}>{heroCopy.release}</span>
          <ArrowDownIcon class={styles.releaseIcon} />
        </a>
        <h1 id="hero-title" class={styles.display}>
          <span>{heroCopy.headline.first}</span>{' '}
          <span>
            <AnimatedWords text={heroCopy.headline.second} />{' '}
            <em ref={accent} class={styles.accent}>
              <AnimatedWords
                text={heroCopy.headline.accent}
                from={wordsOf(heroCopy.headline.second).length}
              />
            </em>
          </span>
        </h1>
        <p {...textStyleProps({size: 'lg', tone: 'muted', class: styles.lede})}>
          {heroCopy.sub}
        </p>
        <div class={styles.cta}>
          <Button href={editorUrl} external size="lg" variant="primary">
            {heroCopy.primary}
          </Button>
          <Button href={repositoryUrl} external size="lg" variant="secondary">
            <GitHubIcon />
            {heroCopy.secondary}
          </Button>
        </div>
        <p
          {...textStyleProps({
            size: 'caption',
            tone: 'hint',
            class: styles.note,
          })}
        >
          {heroCopy.note}
        </p>
      </div>
      <Studio editor={props.editor} commands={props.commands} />
      <ProofStrip stars={props.stars} class={styles.proof} />
    </section>
  );
}
