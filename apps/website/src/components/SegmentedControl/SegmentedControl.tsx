import {
  indicator as indicatorClass,
  list as listClass,
  segment as segmentClass,
  segmentedControlStyleProps,
  type SegmentedControlStyleOptions,
} from '@codeui/styles/segmentedcontrol';
import {
  createEffect,
  createSignal,
  For,
  type JSX,
  on,
  onCleanup,
  onMount,
  Show,
} from 'solid-js';
import styles from './SegmentedControl.module.css';

export type SegmentedOption<V extends string> = {
  readonly value: V;
  readonly label: JSX.Element;
};

export type SegmentedControlProps<V extends string> = {
  options: readonly SegmentedOption<V>[];
  value: V;
  onChange: (value: V) => void;
  label?: string;
  labelledBy?: string;
  size?: SegmentedControlStyleOptions['size'];
  fluid?: boolean;
  class?: string;
};

const stepByKey: Readonly<Record<string, number>> = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
};

function targetIndex(key: string, current: number, last: number) {
  if (key === 'Home') return 0;
  if (key === 'End') return last;
  const step = stepByKey[key];
  return step === undefined ? undefined : current + step;
}

export function SegmentedControl<V extends string>(
  props: SegmentedControlProps<V>,
) {
  const segments = new Map<V, HTMLButtonElement>();
  const [geometry, setGeometry] = createSignal<{left: number; width: number}>();
  const [instant, setInstant] = createSignal(true);

  const place = (animate: boolean) => {
    const segment = segments.get(props.value);
    if (!segment?.offsetWidth) return;
    setInstant(!animate);
    setGeometry({left: segment.offsetLeft, width: segment.offsetWidth});
  };

  onMount(() => {
    place(false);
    const observer = new ResizeObserver(() => place(false));
    for (const segment of segments.values()) observer.observe(segment);
    onCleanup(() => observer.disconnect());
  });

  createEffect(
    on(
      () => props.value,
      () => place(true),
      {defer: true},
    ),
  );

  const select = (index: number) => {
    const count = props.options.length;
    const option = props.options[(index + count) % count];
    props.onChange(option.value);
    segments.get(option.value)?.focus();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const current = props.options.findIndex(o => o.value === props.value);
    const target = targetIndex(event.key, current, props.options.length - 1);
    if (target === undefined) return;
    event.preventDefault();
    select(target);
  };

  return (
    <div
      {...segmentedControlStyleProps({
        size: props.size,
        fluid: props.fluid,
        class: props.class,
      })}
      data-indicator-ready={geometry() ? '' : undefined}
    >
      <div
        class={listClass}
        role="radiogroup"
        aria-label={props.label}
        aria-labelledby={props.labelledBy}
        onKeyDown={onKeyDown}
      >
        <Show when={geometry()}>
          {placed => (
            <span
              class={`${indicatorClass} ${styles.indicator}`}
              data-instant={instant() ? '' : undefined}
              style={{
                width: `${placed().width}px`,
                transform: `translateX(${placed().left}px)`,
              }}
              aria-hidden="true"
            />
          )}
        </Show>
        <For each={props.options}>
          {option => {
            const selected = () => option.value === props.value;
            return (
              <button
                ref={element => segments.set(option.value, element)}
                type="button"
                role="radio"
                class={segmentClass}
                aria-checked={selected()}
                data-selected={selected() ? '' : undefined}
                tabIndex={selected() ? 0 : -1}
                onClick={() => props.onChange(option.value)}
              >
                {option.label}
              </button>
            );
          }}
        </For>
      </div>
    </div>
  );
}
