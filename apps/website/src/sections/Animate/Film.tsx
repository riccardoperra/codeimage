import {textStyleProps} from '@codeui/styles/text';
import {For} from 'solid-js';
import {Badge} from '~/components/Badge/Badge';
import {animateCopy} from '~/content/animate';
import {filmScripts, inlineScript} from './boot';
import type {FilmView} from './filmView';
import styles from './Film.module.css';
import {Panel} from './Panel';
import {Stage} from './Stage';
import {sectionStylesheet} from './stylesheet';
import {animated, switched} from './view';

type FilmProps = {film: FilmView};

const anchorOf = (id: string) => `animate-${id}`;

export function Film(props: FilmProps) {
  return (
    <div
      class={styles.film}
      style={{'--ci-animate-story-ms': props.film.timeline.durationMs}}
    >
      <script>{inlineScript(filmScripts.mode)}</script>
      <style>{sectionStylesheet(props.film.keyframes)}</style>
      <p class="sr-only">{animateCopy.description}</p>
      <div class={styles.screen} data-screen>
        <ol class={styles.captions}>
          <For each={props.film.beats}>
            {view => {
              const text = textStyleProps({
                size: 'md',
                tone: 'muted',
                class: styles.caption,
              });
              return (
                <li {...text} {...switched(view.caption, text.class)}>
                  {view.beat.caption}
                </li>
              );
            }}
          </For>
        </ol>
        <nav class={styles.nav} aria-label={animateCopy.beatsLabel}>
          <ol class={styles.navList}>
            <For each={props.film.beats}>
              {view => (
                <li>
                  <a
                    {...animated(view.label, styles.navLink)}
                    href={`#${anchorOf(view.beat.id)}`}
                  >
                    <span {...textStyleProps({size: 'caption'})}>
                      {view.beat.label}
                    </span>
                    <span class={styles.navBar}>
                      <span {...animated(view.fill, styles.navFill)} />
                    </span>
                  </a>
                </li>
              )}
            </For>
          </ol>
        </nav>
        <Stage film={props.film} />
        <div class={styles.aside} data-still-part aria-hidden="true" inert>
          <Panel film={props.film} />
        </div>
      </div>
      <div class={styles.track} aria-hidden="true">
        <For each={props.film.beats}>
          {view => (
            <div
              id={anchorOf(view.beat.id)}
              class={styles.beat}
              style={{'--ci-animate-length': view.beat.length}}
              data-end={view.endMs}
            />
          )}
        </For>
        <div
          class={styles.beat}
          style={{'--ci-animate-length': props.film.timeline.story.tail}}
        />
      </div>
      <div class={styles.stills}>
        <For each={props.film.beats}>
          {view => (
            <figure
              class={styles.still}
              style={{'--ci-animate-still-at': view.endMs}}
            >
              <figcaption class={styles.stillCaption}>
                <Badge tone="neutral">
                  {animateCopy.stillLabel(view.index + 1, view.beat.label)}
                </Badge>
                <p {...textStyleProps({size: 'md'})}>{view.beat.caption}</p>
              </figcaption>
              <div class={styles.slot} data-still-slot />
            </figure>
          )}
        </For>
      </div>
      <script>{inlineScript(filmScripts.boot)}</script>
    </div>
  );
}
