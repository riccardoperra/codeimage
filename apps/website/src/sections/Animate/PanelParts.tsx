import {
  list as segmentedList,
  segment as segmentClass,
  segmentedControlStyleProps,
} from '@codeui/styles/segmentedcontrol';
import {input as selectInput, selectStyleProps} from '@codeui/styles/select';
import {For, type JSX} from 'solid-js';
import {ChevronDownIcon} from '~/components/Icon/icons';
import {type EasingName, easingCurves} from '~/content/animate';
import type {Switch} from './panelMotion';
import styles from './Panel.module.css';
import {switched} from './view';

type StackItem = {readonly view: Switch; readonly label: JSX.Element};

export function Stack(props: {items: readonly StackItem[]; class?: string}) {
  return (
    <span class={props.class ? `${styles.stack} ${props.class}` : styles.stack}>
      <For each={props.items}>
        {item => <span {...switched(item.view)}>{item.label}</span>}
      </For>
    </span>
  );
}

export function Trigger(props: {
  children: JSX.Element;
  icon?: JSX.Element;
  class?: string;
}) {
  return (
    <span {...selectStyleProps.root({fieldSize: 'xs', class: styles.select})}>
      <span
        {...selectStyleProps.trigger({
          size: 'xs',
          variant: 'filled',
          class: props.class
            ? `${styles.trigger} ${props.class}`
            : styles.trigger,
        })}
      >
        <span class={selectInput}>{props.children}</span>
        {props.icon ?? <ChevronDownIcon class={styles.chevron} />}
      </span>
    </span>
  );
}

export function Field(props: {value: number}) {
  return (
    <Trigger class={styles.field} icon={<StepperIcon />}>
      <span class={styles.fieldValue}>{props.value}</span>
    </Trigger>
  );
}

export function Segmented(props: {
  items: readonly {readonly key: string; readonly label: JSX.Element}[];
  selected: string;
  class?: string;
  itemClass?: string;
}) {
  return (
    <span {...segmentedControlStyleProps({size: 'xs', class: props.class})}>
      <span class={segmentedList}>
        <For each={props.items}>
          {item => (
            <span
              class={
                props.itemClass
                  ? `${segmentClass} ${props.itemClass}`
                  : segmentClass
              }
              data-selected={item.key === props.selected ? '' : undefined}
            >
              {item.label}
            </span>
          )}
        </For>
      </span>
    </span>
  );
}

const round = (value: number) => Number(value.toFixed(2));

function glyphPath(easing: EasingName) {
  const [x1, y1, x2, y2] = easingCurves[easing];
  return `M10 90C${round(10 + x1 * 80)} ${round(90 - y1 * 80)} ${round(10 + x2 * 80)} ${round(90 - y2 * 80)} 90 10`;
}

export function EasingGlyph(props: {easing: EasingName; class?: string}) {
  return (
    <svg class={props.class} viewBox="0 0 100 100" aria-hidden="true">
      <path d={glyphPath(props.easing)} />
    </svg>
  );
}

export const GripIcon = () => (
  <svg class={styles.gripIcon} viewBox="0 0 10 16" aria-hidden="true">
    <circle cx="3" cy="3" r="1.4" />
    <circle cx="7" cy="3" r="1.4" />
    <circle cx="3" cy="8" r="1.4" />
    <circle cx="7" cy="8" r="1.4" />
    <circle cx="3" cy="13" r="1.4" />
    <circle cx="7" cy="13" r="1.4" />
  </svg>
);

export const CardsIcon = () => (
  <svg
    class={styles.layoutIcon}
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    aria-hidden="true"
  >
    <rect x="1.75" y="3.75" width="5.5" height="8.5" rx="1.5" />
    <rect x="8.75" y="3.75" width="5.5" height="8.5" rx="1.5" />
  </svg>
);

export const ListIcon = () => (
  <svg
    class={styles.layoutIcon}
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
    aria-hidden="true"
  >
    <path d="M2.5 4h11M2.5 8h11M2.5 12h11" />
  </svg>
);

export const StepperIcon = () => (
  <svg
    class={styles.chevron}
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M5 6.5l3-3 3 3M5 9.5l3 3 3-3" />
  </svg>
);
