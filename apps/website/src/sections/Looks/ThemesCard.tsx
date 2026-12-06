import {itemInput, optionCardStyleProps} from '@codeui/styles/optioncard';
import {textStyleProps} from '@codeui/styles/text';
import {createUniqueId, For, Show} from 'solid-js';
import {Badge} from '~/components/Badge/Badge';
import {CodeWindow} from '~/components/CodeWindow/CodeWindow';
import {windowMetrics} from '~/components/CodeWindow/metrics';
import {looksCopy, looksThemeIds, themeSnippet} from '~/content/looks';
import {newEditorThemeIds} from '~/content/newEditorThemes';
import {editorThemes, type EditorThemeId} from '~/content/themes';
import {CardFrame, FeatureCard} from '~/components/FeatureCard/FeatureCard';
import type {Looks} from './looksStore';
import styles from './ThemesCard.module.css';

const copy = looksCopy.themes;
const themeMetrics = windowMetrics(themeSnippet, 'editor');

const moveBy: Readonly<Record<string, (columns: number) => number>> = {
  ArrowRight: () => 1,
  ArrowLeft: () => -1,
  ArrowDown: columns => columns,
  ArrowUp: columns => -columns,
};

export type ThemesCardProps = {looks: Looks; class?: string};

export function ThemesCard(props: ThemesCardProps) {
  const titleId = createUniqueId();
  const group = createUniqueId();
  const radios = new Map<EditorThemeId, HTMLInputElement>();
  let grid: HTMLDivElement | undefined;
  const shown = () => editorThemes[props.looks.shown('theme')];
  const restore = () => props.looks.restore('theme');

  const onKeyDown = (event: KeyboardEvent) => {
    const current = looksThemeIds.findIndex(
      id => radios.get(id) === event.target,
    );
    if (current < 0) return;
    if (event.key === 'Enter') {
      event.preventDefault();
      return props.looks.commit('theme', looksThemeIds[current]);
    }
    if (event.key === 'Escape') return restore();
    const move = moveBy[event.key];
    if (!move || !grid) return;
    event.preventDefault();
    const columns = getComputedStyle(grid).gridTemplateColumns.split(' ');
    const next = Math.max(
      0,
      Math.min(looksThemeIds.length - 1, current + move(columns.length)),
    );
    radios.get(looksThemeIds[next])?.focus();
  };

  const onFocusOut = (event: FocusEvent) => {
    const next = event.relatedTarget;
    if (next instanceof Node && grid?.contains(next)) return;
    restore();
  };

  return (
    <FeatureCard
      title={copy.title}
      titleId={titleId}
      body={copy.body}
      class={props.class}
    >
      <figure class={styles.view}>
        <CardFrame
          class={styles.frame}
          background={shown().frame}
          padding={28}
          content={themeMetrics}
        >
          <CodeWindow
            snippet={themeSnippet}
            theme={shown()}
            windowStyle="editor"
            surface="solid"
            border="none"
          />
        </CardFrame>
        <figcaption class={styles.caption}>
          <span {...textStyleProps({size: 'sm', weight: 'medium'})}>
            {shown().name}
          </span>
          <span {...textStyleProps({size: 'sm', tone: 'hint'})}>
            {copy.schemes[shown().scheme]}
          </span>
        </figcaption>
      </figure>
      <div
        ref={grid}
        {...optionCardStyleProps.root({class: styles.cards})}
        role="radiogroup"
        aria-labelledby={titleId}
        onKeyDown={onKeyDown}
        onFocusOut={onFocusOut}
        onPointerLeave={event => {
          if (event.pointerType === 'mouse') restore();
        }}
      >
        <For each={looksThemeIds}>
          {themeId => (
            <ThemeCard
              themeId={themeId}
              group={group}
              looks={props.looks}
              register={element => radios.set(themeId, element)}
            />
          )}
        </For>
      </div>
    </FeatureCard>
  );
}

type ThemeCardProps = {
  themeId: EditorThemeId;
  group: string;
  looks: Looks;
  register: (element: HTMLInputElement) => void;
};

function ThemeCard(props: ThemeCardProps) {
  const theme = () => editorThemes[props.themeId];
  const inputId = () => `${props.group}-${props.themeId}`;
  const checked = () => props.looks.state.committed.theme === props.themeId;
  const preview = () => props.looks.preview('theme', props.themeId);
  return (
    <div {...optionCardStyleProps.item({class: styles.item})}>
      <input
        ref={element => props.register(element)}
        class={itemInput}
        type="radio"
        name={props.group}
        id={inputId()}
        value={props.themeId}
        checked={checked()}
        onFocus={preview}
        onChange={() => props.looks.commit('theme', props.themeId)}
      />
      <label
        {...optionCardStyleProps.itemLabel({class: styles.card})}
        for={inputId()}
        data-checked={checked() ? '' : undefined}
        onPointerEnter={event => {
          if (event.pointerType === 'mouse') preview();
        }}
        style={{
          '--card-background': theme().background,
          '--card-ink': theme().foreground,
          '--card-keyword': theme().syntax.keyword,
          '--card-function': theme().syntax.function,
          '--card-type': theme().syntax.type,
          '--card-string': theme().syntax.string,
          '--card-property': theme().syntax.property,
          '--card-number': theme().syntax.number,
        }}
      >
        <span class={styles.bars} aria-hidden="true">
          <span>
            <i />
            <i />
          </span>
          <span>
            <i />
            <i />
          </span>
          <span>
            <i />
            <i />
          </span>
        </span>
        <span class={styles.foot}>
          <span class={styles.name}>{theme().name}</span>
          <Show when={newEditorThemeIds.includes(props.themeId)}>
            <span data-cui-theme={theme().scheme}>
              <Badge tone="new" size="sm" />
            </span>
          </Show>
        </span>
      </label>
    </div>
  );
}
