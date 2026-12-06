import {buttonStyleProps} from '@codeui/styles/button';
import {popoverStyleProps} from '@codeui/styles/popover';
import {For, Show} from 'solid-js';
import {
  animatePanelCopy,
  easingCurves,
  type EasingName,
} from '~/content/animate';
import type {FilmView} from './filmView';
import styles from './PanelRows.module.css';
import type {PopoverView, RowView} from './panelMotion';
import {EasingGlyph, Field, GripIcon, Segmented} from './PanelParts';
import {animated, seconds, switched} from './view';

const easingChoices = () => [
  ...(Object.keys(easingCurves) as EasingName[]).map(key => ({
    key,
    label: animatePanelCopy.easings[key],
  })),
  {key: 'custom', label: animatePanelCopy.custom},
];

const percent = (value: number) => Number((value * 100).toFixed(2));

function curvePaths(easing: EasingName) {
  const [x1, y1, x2, y2] = easingCurves[easing].map(percent);
  return {
    guide: `M0 100L${x1} ${100 - y1}M100 0L${x2} ${100 - y2}`,
    line: `M0 100C${x1} ${100 - y1} ${x2} ${100 - y2} 100 0`,
    points: [
      [x1, y1],
      [x2, y2],
    ],
  };
}

function Curve(props: {popover: PopoverView}) {
  const paths = () => curvePaths(props.popover.easing);
  return (
    <div class={styles.curve}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path class={styles.guide} d={paths().guide} />
        <path class={styles.line} d={paths().line} />
      </svg>
      <For each={paths().points}>
        {([x, y]) => (
          <i
            class={styles.point}
            style={{
              '--ci-animate-point-x': x / 100,
              '--ci-animate-point-y': 1 - y / 100,
            }}
          />
        )}
      </For>
      <span {...animated(props.popover.x, styles.dotX)}>
        <span {...animated(props.popover.y, styles.dotY)}>
          <i />
        </span>
      </span>
    </div>
  );
}

function Popover(props: {popover: PopoverView; ms: number}) {
  const content = popoverStyleProps({class: styles.popover});
  return (
    <div {...content} {...switched(props.popover.open, content.class)}>
      <div class={styles.popoverField}>
        <span>{animatePanelCopy.transition}</span>
        <Field value={props.ms} />
      </div>
      <Segmented
        class={styles.easings}
        itemClass={styles.easing}
        items={easingChoices()}
        selected={props.popover.easing}
      />
      <Curve popover={props.popover} />
      <span {...buttonStyleProps({size: 'xs', variant: 'secondary'})}>
        {animatePanelCopy.playTransition}
      </span>
    </div>
  );
}

function RowSurface(props: {row: RowView}) {
  return (
    <span class={styles.surface}>
      <span {...switched(props.row.current, styles.current)}>
        <i {...animated(props.row.progress, styles.progress)} />
      </span>
      <span {...switched(props.row.selected, styles.outline)} />
    </span>
  );
}

export function PanelRows(props: {film: FilmView}) {
  const popoverOf = (row: RowView) =>
    props.film.panel.popovers.find(
      popover => popover.segment.key === row.segment.key,
    );
  return (
    <div class={styles.list}>
      <For each={props.film.panel.rows}>
        {row => {
          const step = props.film.timeline.story.steps[row.segment.step];
          const easing = step.enter?.easing ?? 'linear';
          return row.segment.key.startsWith('hold') ? (
            <div class={`${styles.row} ${styles.tabRow}`}>
              <RowSurface row={row} />
              <span class={styles.grip}>
                <GripIcon />
              </span>
              <span class={styles.number}>{row.segment.step + 1}</span>
              <span class={styles.name}>{step.snippet.name}</span>
              <span class={styles.meta}>
                {animatePanelCopy.lines(step.snippet.lines.length)}
              </span>
              <span class={styles.duration}>{seconds(row.segment.ms)}</span>
            </div>
          ) : (
            <div class={`${styles.row} ${styles.transitionRow}`}>
              <RowSurface row={row} />
              <span>↓</span>
              <EasingGlyph easing={easing} class={styles.glyph} />
              <span>
                <b>{row.segment.ms} ms</b> {animatePanelCopy.easings[easing]}
              </span>
              <Show when={popoverOf(row)}>
                {popover => <Popover popover={popover()} ms={row.segment.ms} />}
              </Show>
            </div>
          );
        }}
      </For>
      <div class={styles.newTab}>{animatePanelCopy.addTab}</div>
    </div>
  );
}
