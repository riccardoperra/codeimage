import {badgeStyleProps, label as badgeLabelClass} from '@codeui/styles/badge';
import {textStyleProps} from '@codeui/styles/text';
import {For, type JSX} from 'solid-js';
import {Button} from '~/components/Button/Button';
import {ArrowDownIcon, GitHubIcon} from '~/components/Icon/icons';
import {heroCopy, sectionCopy} from '~/content/copy';
import {editorUrl, repositoryUrl} from '~/core/constants';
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

function AnimatedAccent(props: {text: string}) {
  const words = () => {
    let index = 0;
    return props.text
      .split(' ')
      .map(word => [...word].map(char => ({char, index: index++})));
  };
  return (
    <em class={styles.accent}>
      <span class="sr-only">{props.text}</span>
      <span aria-hidden="true">
        <For each={words()}>
          {(word, wordIndex) => (
            <>
              {wordIndex() > 0 ? ' ' : ''}
              <span class={styles.accentWord}>
                <For each={word}>
                  {letter => (
                    <span
                      class={styles.accentChar}
                      style={{'--i': letter.index}}
                    >
                      {letter.char}
                    </span>
                  )}
                </For>
              </span>
            </>
          )}
        </For>
      </span>
    </em>
  );
}

export function Hero(props: HeroProps) {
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
            {heroCopy.headline.second}
            <AnimatedAccent text={heroCopy.headline.accent} />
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
