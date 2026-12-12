import {textStyleProps} from '@codeui/styles/text';
import {createMemo, createUniqueId, onCleanup, onMount} from 'solid-js';
import {CodeWindow} from '~/components/CodeWindow/CodeWindow';
import {windowMetrics} from '~/components/CodeWindow/metrics';
import {
  SegmentedControl,
  type SegmentedOption,
} from '~/components/SegmentedControl/SegmentedControl';
import {
  looksBorders,
  looksCopy,
  looksSurfaces,
  looksWindowStyles,
  windowSnippet,
} from '~/content/looks';
import {editorThemes} from '~/content/themes';
import {prefersReducedMotion} from '~/core/inputModality';
import {CardFrame, FeatureCard} from '~/components/FeatureCard/FeatureCard';
import type {Looks, LooksControls} from './looksStore';
import styles from './WindowCard.module.css';

const washDelay = 500;
const copy = looksCopy.windows;

type WindowControl = Exclude<keyof LooksControls, 'theme'>;

const options = {
  windowStyle: looksWindowStyles.map(value => ({
    value,
    label: copy.windowStyles[value],
  })),
  surface: looksSurfaces.map(value => ({value, label: copy.surfaces[value]})),
  border: looksBorders.map(value => ({value, label: copy.borders[value]})),
} satisfies {
  [K in WindowControl]: readonly SegmentedOption<LooksControls[K]>[];
};

export type WindowCardProps = {looks: Looks; class?: string};

export function WindowCard(props: WindowCardProps) {
  let canvas: HTMLDivElement | undefined;
  let surfaceTouched = false;
  const committed = () => props.looks.state.committed;
  const theme = () => editorThemes[props.looks.shown('theme')];
  const metrics = createMemo(() =>
    windowMetrics(windowSnippet, committed().windowStyle),
  );

  onMount(() => {
    if (prefersReducedMotion()) return props.looks.commit('surface', 'wash');
    if (!canvas) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      entries => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        observer.disconnect();
        timer = setTimeout(() => {
          if (!surfaceTouched) props.looks.commit('surface', 'wash');
        }, washDelay);
      },
      {threshold: 0.6},
    );
    observer.observe(canvas);
    onCleanup(() => {
      observer.disconnect();
      clearTimeout(timer);
    });
  });

  return (
    <FeatureCard fresh title={copy.title} body={copy.body} class={props.class}>
      <CardFrame
        grow
        canvasRef={element => (canvas = element)}
        background={theme().frame}
        padding={44}
        maxScale={1.4}
        content={metrics()}
      >
        <CodeWindow
          snippet={windowSnippet}
          theme={theme()}
          windowStyle={committed().windowStyle}
          surface={committed().surface}
          border={committed().border}
        />
      </CardFrame>
      <div class={styles.controls}>
        <ControlField
          label={copy.window}
          options={options.windowStyle}
          value={committed().windowStyle}
          onChange={value => props.looks.commit('windowStyle', value)}
        />
        <ControlField
          label={copy.surface}
          options={options.surface}
          value={committed().surface}
          onChange={value => {
            surfaceTouched = true;
            props.looks.commit('surface', value);
          }}
        />
        <ControlField
          label={copy.border}
          options={options.border}
          value={committed().border}
          onChange={value => props.looks.commit('border', value)}
        />
      </div>
    </FeatureCard>
  );
}

type ControlFieldProps<V extends string> = {
  label: string;
  options: readonly SegmentedOption<V>[];
  value: V;
  onChange: (value: V) => void;
};

function ControlField<V extends string>(props: ControlFieldProps<V>) {
  const labelId = createUniqueId();
  return (
    <div class={styles.control}>
      <span
        id={labelId}
        {...textStyleProps({size: 'sm', tone: 'label', weight: 'medium'})}
      >
        {props.label}
      </span>
      <SegmentedControl
        options={props.options}
        value={props.value}
        onChange={value => props.onChange(value)}
        labelledBy={labelId}
        size="sm"
      />
    </div>
  );
}
