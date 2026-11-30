import {
  content as contentClass,
  input as inputClass,
  item as itemClass,
  itemIndicator as indicatorClass,
  listbox as listboxClass,
  selectStyleProps,
} from '@codeui/styles/select';
import {createSignal, createUniqueId, For, Show} from 'solid-js';
import {CheckIcon, ChevronDownIcon} from '~/components/Icon/icons';
import {createOverlay} from '~/components/Overlay/createOverlay';
import {codeUiCopy} from '~/content/codeui';
import styles from './FontSelect.module.css';

const fonts = codeUiCopy.specimen.font.options;

const moves: Readonly<Record<string, (index: number, last: number) => number>> =
  {
    ArrowDown: index => index + 1,
    ArrowUp: index => index - 1,
    Home: () => 0,
    End: (_, last) => last,
  };

export function FontSelect() {
  const id = createUniqueId();
  const labelId = `${id}-label`;
  const nameId = `${id}-name`;
  const listId = `${id}-list`;
  const optionId = (index: number) => `${id}-option-${index}`;
  const [value, setValue] = createSignal(0);
  const [active, setActive] = createSignal(0);
  let trigger: HTMLButtonElement | undefined;
  let panel: HTMLDivElement | undefined;
  let list: HTMLUListElement | undefined;
  const overlay = createOverlay({
    ownedBy: () => [panel, trigger],
    onHide: () => undefined,
  });

  const open = (keyboard: boolean) => {
    overlay.show(keyboard);
    setActive(value());
    list?.focus({preventScroll: true});
  };
  const close = (instant: boolean) => {
    overlay.hide(instant);
    trigger?.focus({preventScroll: true});
  };
  const pick = (index: number, keyboard: boolean) => {
    setValue(index);
    close(keyboard);
  };

  const onListKeyDown = (event: KeyboardEvent) => {
    const move = moves[event.key];
    if (move) {
      event.preventDefault();
      const last = fonts.length - 1;
      return setActive(Math.max(0, Math.min(last, move(active(), last))));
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
    if (event.key === 'Tab') overlay.hide(false);
  };

  return (
    <div {...selectStyleProps.root({fieldSize: 'sm', class: styles.select})}>
      <span id={labelId} class="sr-only">
        {codeUiCopy.specimen.font.label}
      </span>
      <button
        ref={trigger}
        {...selectStyleProps.trigger({
          size: 'sm',
          variant: 'filled',
          class: styles.trigger,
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
        <span class={`${inputClass} ${styles.value}`}>
          <span id={nameId}>{fonts[value()]}</span>
        </span>
        <ChevronDownIcon class={styles.chevron} />
      </button>
      <Show when={overlay.mounted()}>
        <div
          ref={panel}
          class={`${contentClass} ${styles.popover}`}
          {...overlay.attributes()}
          onAnimationEnd={() => overlay.onAnimationEnd()}
        >
          <ul
            ref={list}
            class={listboxClass}
            role="listbox"
            id={listId}
            tabIndex={-1}
            aria-labelledby={labelId}
            aria-activedescendant={optionId(active())}
            onKeyDown={onListKeyDown}
          >
            <For each={fonts}>
              {(font, index) => (
                <li
                  id={optionId(index())}
                  class={`${itemClass} ${styles.option}`}
                  role="option"
                  aria-selected={value() === index()}
                  data-selected={value() === index() ? '' : undefined}
                  data-highlighted={active() === index() ? '' : undefined}
                  onPointerMove={() => setActive(index())}
                  onClick={() => pick(index(), false)}
                >
                  <span class={styles.optionLabel}>{font}</span>
                  <Show when={value() === index()}>
                    <CheckIcon class={indicatorClass} />
                  </Show>
                </li>
              )}
            </For>
          </ul>
        </div>
      </Show>
    </div>
  );
}
