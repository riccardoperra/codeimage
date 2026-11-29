import {
  content as selectContentClass,
  input as selectInputClass,
  item as selectItemClass,
  itemIndicator as selectItemIndicatorClass,
  listbox as selectListboxClass,
  selectStyleProps,
} from '@codeui/styles/select';
import {createSignal, createUniqueId, For, Show} from 'solid-js';
import {CheckIcon, ChevronDownIcon} from '~/components/Icon/icons';
import {createOverlay} from '~/components/Overlay/createOverlay';
import {
  backgroundFill,
  backgrounds,
  type BackgroundId,
} from '~/content/backgrounds';
import {studioCopy} from '~/content/copy';
import {editorThemes} from '~/content/themes';
import {heroBackgroundIds, type HeroEditor} from './heroEditor';
import styles from './Pickers.module.css';

export type BackgroundPickerProps = {editor: HeroEditor; labelClass: string};

const keyMoves: Readonly<
  Record<string, (index: number, last: number) => number>
> = {
  ArrowDown: index => index + 1,
  ArrowUp: index => index - 1,
  Home: () => 0,
  End: (_, last) => last,
};

export function BackgroundPicker(props: BackgroundPickerProps) {
  const id = createUniqueId();
  const labelId = `${id}-label`;
  const nameId = `${id}-name`;
  const listId = `${id}-list`;
  let trigger: HTMLButtonElement | undefined;
  let panel: HTMLDivElement | undefined;
  let list: HTMLUListElement | undefined;
  const items = new Map<BackgroundId, HTMLLIElement>();
  const [active, setActive] = createSignal(0);
  const committed = () => props.editor.state.committed.background;
  const theme = () => editorThemes[props.editor.shown('theme')];
  const overlay = createOverlay({
    ownedBy: () => [panel, trigger],
    onHide: () => props.editor.restore('background'),
  });

  const highlight = (index: number, preview: boolean) => {
    const count = heroBackgroundIds.length;
    const next = (index + count) % count;
    setActive(next);
    items.get(heroBackgroundIds[next])?.scrollIntoView({block: 'nearest'});
    if (preview) props.editor.preview('background', heroBackgroundIds[next]);
  };
  const open = (keyboard: boolean) => {
    overlay.show(keyboard);
    highlight(Math.max(0, heroBackgroundIds.indexOf(committed())), false);
    list?.focus({preventScroll: true});
  };
  const close = (returnFocus: boolean) => {
    overlay.hide(returnFocus);
    if (returnFocus) trigger?.focus({preventScroll: true});
  };
  const pick = (index: number, keyboard: boolean) => {
    props.editor.commit('background', heroBackgroundIds[index]);
    close(keyboard);
    if (!keyboard) trigger?.focus({preventScroll: true});
  };

  const onListKeyDown = (event: KeyboardEvent) => {
    const move = keyMoves[event.key];
    if (move) {
      event.preventDefault();
      return highlight(move(active(), heroBackgroundIds.length - 1), true);
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      return pick(active(), true);
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      return close(true);
    }
    if (event.key === 'Tab') close(false);
  };

  const indexOfEvent = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return -1;
    const item = target.closest('li');
    return heroBackgroundIds.findIndex(key => items.get(key) === item);
  };

  return (
    <div class={styles.group}>
      <div {...selectStyleProps.root({fieldSize: 'sm'})}>
        <span id={labelId} class={props.labelClass}>
          {studioCopy.background}
        </span>
        <button
          ref={trigger}
          {...selectStyleProps.trigger({
            size: 'sm',
            variant: 'filled',
            class: `${styles.trigger} ${styles.backgroundTrigger}`,
          })}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={overlay.open()}
          aria-controls={listId}
          aria-labelledby={`${labelId} ${nameId}`}
          onClick={event =>
            overlay.open() ? close(false) : open(event.detail === 0)
          }
          onKeyDown={event => {
            if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
            event.preventDefault();
            open(true);
          }}
        >
          <span class={`${selectInputClass} ${styles.triggerValue}`}>
            <span
              class={styles.swatch}
              style={{background: backgroundFill(committed(), theme())}}
            />
            <span
              id={nameId}
              class={`${styles.triggerText} ${styles.backgroundName}`}
            >
              {backgrounds[committed()].name}
            </span>
          </span>
          <ChevronDownIcon class={styles.chevron} />
        </button>
      </div>
      <Show when={overlay.mounted()}>
        <div
          ref={panel}
          class={`${selectContentClass} ${styles.popover} ${styles.backgroundPopover}`}
          {...overlay.attributes()}
          onAnimationEnd={() => overlay.onAnimationEnd()}
        >
          <ul
            ref={list}
            class={selectListboxClass}
            role="listbox"
            id={listId}
            tabIndex={-1}
            aria-labelledby={labelId}
            aria-activedescendant={`${id}-${heroBackgroundIds[active()]}`}
            onKeyDown={onListKeyDown}
            onPointerMove={event => {
              const index = indexOfEvent(event);
              if (index >= 0 && index !== active()) highlight(index, true);
            }}
            onPointerLeave={event => {
              if (event.pointerType === 'mouse')
                props.editor.restore('background');
            }}
            onClick={event => {
              const index = indexOfEvent(event);
              if (index >= 0) pick(index, false);
            }}
          >
            <For each={heroBackgroundIds}>
              {(backgroundId, index) => (
                <BackgroundOption
                  backgroundId={backgroundId}
                  optionId={`${id}-${backgroundId}`}
                  selected={committed() === backgroundId}
                  highlighted={active() === index()}
                  fill={backgroundFill(backgroundId, theme())}
                  register={element => items.set(backgroundId, element)}
                />
              )}
            </For>
          </ul>
        </div>
      </Show>
    </div>
  );
}

type BackgroundOptionProps = {
  backgroundId: BackgroundId;
  optionId: string;
  selected: boolean;
  highlighted: boolean;
  fill: string;
  register: (element: HTMLLIElement) => void;
};

function BackgroundOption(props: BackgroundOptionProps) {
  return (
    <li
      ref={element => props.register(element)}
      id={props.optionId}
      class={`${selectItemClass} ${styles.option}`}
      role="option"
      aria-selected={props.selected}
      data-selected={props.selected ? '' : undefined}
      data-highlighted={props.highlighted ? '' : undefined}
    >
      <span class={styles.optionSwatch} style={{background: props.fill}} />
      <span class={styles.optionLabel}>
        {backgrounds[props.backgroundId].name}
      </span>
      <Show when={props.selected}>
        <CheckIcon class={selectItemIndicatorClass} />
      </Show>
    </li>
  );
}
