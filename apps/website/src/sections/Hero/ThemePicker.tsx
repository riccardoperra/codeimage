import {
  itemInput,
  itemName,
  itemText,
  optionCardStyleProps,
  preview as previewClass,
} from '@codeui/styles/optioncard';
import {popoverStyleProps} from '@codeui/styles/popover';
import {
  input as selectInputClass,
  selectStyleProps,
} from '@codeui/styles/select';
import {createUniqueId, For, Show} from 'solid-js';
import {ChevronDownIcon} from '~/components/Icon/icons';
import {createOverlay} from '~/components/Overlay/createOverlay';
import {studioCopy} from '~/content/copy';
import {editorThemes, type EditorThemeId} from '~/content/themes';
import {heroThemeIds, type HeroEditor} from './heroEditor';
import {ThemeSwatch} from './ThemeSwatch';
import styles from './Pickers.module.css';

export type ThemePickerProps = {editor: HeroEditor; labelClass: string};

const moveBy: Readonly<Record<string, (columns: number) => number>> = {
  ArrowRight: () => 1,
  ArrowLeft: () => -1,
  ArrowDown: columns => columns,
  ArrowUp: columns => -columns,
};

export function ThemePicker(props: ThemePickerProps) {
  const id = createUniqueId();
  const labelId = `${id}-label`;
  const nameId = `${id}-name`;
  const panelId = `${id}-panel`;
  let trigger: HTMLButtonElement | undefined;
  let panel: HTMLDivElement | undefined;
  let cards: HTMLDivElement | undefined;
  const radios = new Map<EditorThemeId, HTMLInputElement>();
  const committed = () => editorThemes[props.editor.state.committed.theme];
  const overlay = createOverlay({
    ownedBy: () => [panel, trigger],
    onHide: () => props.editor.restore('theme'),
  });

  const open = (keyboard: boolean) => {
    overlay.show(keyboard);
    radios.get(committed().id)?.focus({preventScroll: true});
  };
  const close = (returnFocus: boolean) => {
    overlay.hide(returnFocus);
    if (returnFocus) trigger?.focus({preventScroll: true});
  };
  const commit = (themeId: EditorThemeId, keyboard: boolean) => {
    props.editor.commit('theme', themeId);
    close(keyboard);
  };

  const onCardsKeyDown = (event: KeyboardEvent) => {
    const order = [...radios.keys()];
    const current = order.findIndex(key => radios.get(key) === event.target);
    if (current < 0) return;
    if (event.key === 'Enter') {
      event.preventDefault();
      return commit(order[current], true);
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      return close(true);
    }
    const move = moveBy[event.key];
    if (!move || !cards) return;
    event.preventDefault();
    const columns =
      getComputedStyle(cards).gridTemplateColumns.split(' ').length;
    const next = Math.max(
      0,
      Math.min(order.length - 1, current + move(columns)),
    );
    radios.get(order[next])?.focus();
  };

  const onFocusOut = (event: FocusEvent) => {
    const next = event.relatedTarget;
    if (!(next instanceof Node) || panel?.contains(next) || next === trigger) {
      return;
    }
    close(false);
  };

  return (
    <div class={styles.group}>
      <div {...selectStyleProps.root({fieldSize: 'sm'})}>
        <span id={labelId} class={props.labelClass}>
          {studioCopy.theme}
        </span>
        <button
          ref={trigger}
          {...selectStyleProps.trigger({
            size: 'sm',
            variant: 'filled',
            class: `${styles.trigger} ${styles.themeTrigger}`,
          })}
          type="button"
          aria-haspopup="dialog"
          aria-expanded={overlay.open()}
          aria-controls={panelId}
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
            <ThemeSwatch theme={committed()} />
            <span id={nameId} class={styles.triggerText}>
              {committed().name}
            </span>
          </span>
          <ChevronDownIcon class={styles.chevron} />
        </button>
      </div>
      <Show when={overlay.mounted()}>
        <div
          ref={panel}
          id={panelId}
          {...popoverStyleProps({
            class: `${styles.popover} ${styles.themePopover}`,
          })}
          {...overlay.attributes()}
          role="dialog"
          aria-labelledby={labelId}
          onAnimationEnd={() => overlay.onAnimationEnd()}
          onFocusOut={onFocusOut}
        >
          <div
            ref={cards}
            {...optionCardStyleProps.root()}
            role="radiogroup"
            aria-labelledby={labelId}
            onKeyDown={onCardsKeyDown}
            onPointerLeave={event => {
              if (event.pointerType === 'mouse') props.editor.restore('theme');
            }}
          >
            <For each={heroThemeIds}>
              {themeId => (
                <ThemeCard
                  themeId={themeId}
                  group={id}
                  editor={props.editor}
                  register={element => radios.set(themeId, element)}
                  onCommit={() => commit(themeId, false)}
                />
              )}
            </For>
          </div>
        </div>
      </Show>
    </div>
  );
}

type ThemeCardProps = {
  themeId: EditorThemeId;
  group: string;
  editor: HeroEditor;
  register: (element: HTMLInputElement) => void;
  onCommit: () => void;
};

function ThemeCard(props: ThemeCardProps) {
  const theme = () => editorThemes[props.themeId];
  const inputId = () => `${props.group}-${props.themeId}`;
  const checked = () => props.editor.state.committed.theme === props.themeId;
  const preview = () => props.editor.preview('theme', props.themeId);
  return (
    <div {...optionCardStyleProps.item()}>
      <input
        ref={element => props.register(element)}
        class={itemInput}
        type="radio"
        name={`${props.group}-themes`}
        id={inputId()}
        value={props.themeId}
        checked={checked()}
        onFocus={preview}
        onChange={() => props.onCommit()}
      />
      <label
        {...optionCardStyleProps.itemLabel({variant: 'tile'})}
        for={inputId()}
        data-checked={checked() ? '' : undefined}
        onPointerEnter={preview}
      >
        <span class={previewClass} style={{background: theme().frame}}>
          <ThemeSwatch theme={theme()} detailed />
        </span>
        <span class={itemText}>
          <span class={itemName}>{theme().name}</span>
        </span>
      </label>
    </div>
  );
}
