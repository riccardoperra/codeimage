import {
  content,
  empty,
  group as groupClass,
  hint,
  item,
  itemDescription,
  itemLabel,
  leading,
  listbox,
  search,
  searchInput,
  title,
} from '@codeui/styles/commandmenu';
import {panel} from '@codeui/styles/dialog';
import {
  createEffect,
  createMemo,
  createSignal,
  createUniqueId,
  For,
  type JSX,
  on,
  onCleanup,
  onMount,
  Show,
  untrack,
} from 'solid-js';
import {type Command, commandGroups, commandMenuCopy} from '~/content/commands';
import type {HeroEditor} from '~/sections/Hero/heroEditor';
import {ExternalIcon} from '../Icon/icons';
import {
  type CommandRow,
  committedThemeRow,
  filterRows,
  isCurrent,
  previews,
  randomize,
  sendControl,
  swatchOf,
  wrapIndex,
} from './commandRows';
import styles from './CommandMenu.module.css';
import type {CommandMenuController} from './createCommandMenu';
import {SearchIcon} from './icons';
import {ActionIcon, SizeIcon, WindowIcon} from './panelIcons';

export type CommandMenuPanelProps = {
  controller: CommandMenuController;
  editor: HeroEditor;
  reveal?: () => void;
};

const stepByKey: Readonly<Record<string, number>> = {ArrowDown: 1, ArrowUp: -1};

export default function CommandMenuPanel(props: CommandMenuPanelProps) {
  const id = createUniqueId();
  const optionId = (index: number) => `${id}-option-${index}`;
  let root: HTMLDivElement | undefined;
  let input: HTMLInputElement | undefined;
  const options: HTMLLIElement[] = [];
  const [query, setQuery] = createSignal('');
  const rows = createMemo(() => filterRows(commandGroups, query()));
  const [active, setActive] = createSignal(
    untrack(() => committedThemeRow(rows(), props.editor)),
  );

  const highlight = (index: number, preview: boolean) => {
    setActive(index);
    if (!preview) return;
    props.editor.restore();
    const command = rows()[index]?.command;
    if (command && previews(command))
      sendControl(command, props.editor.preview);
  };

  const run = (command: Command) => {
    props.editor.restore();
    props.controller.close(true);
    if (command.kind === 'link') {
      window.open(command.href, '_blank', 'noopener');
      return;
    }
    if (command.kind === 'control') {
      sendControl(command, props.editor.commit);
      if (command.control === 'size') props.reveal?.();
      return;
    }
    if (command.action === 'randomize') return randomize(props.editor);
    if (props.editor.state.play === 'idle') props.editor.togglePlay();
    props.reveal?.();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const step = stepByKey[event.key];
    if (step !== undefined) {
      event.preventDefault();
      if (rows().length)
        highlight(wrapIndex(active() + step, rows().length), true);
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      const command = rows()[active()]?.command;
      if (command) run(command);
      return;
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      return props.controller.close(true);
    }
    if (event.key === 'Tab') event.preventDefault();
  };

  onMount(() => {
    input?.focus({preventScroll: true});
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element) || root?.contains(target)) return;
      if (target.closest('[data-command-menu-trigger]')) return;
      props.controller.close(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    onCleanup(() => document.removeEventListener('pointerdown', onPointerDown));
  });
  onCleanup(() => props.editor.restore());

  createEffect(
    on(active, index => options[index]?.scrollIntoView({block: 'nearest'})),
  );

  return (
    <div
      ref={root}
      class={`${panel()} ${content} ${styles.menu}`}
      role="dialog"
      aria-labelledby={`${id}-title`}
    >
      <h2 id={`${id}-title`} class={title}>
        {commandMenuCopy.title}
      </h2>
      <div class={search}>
        <SearchIcon />
        <input
          ref={input}
          class={searchInput}
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={rows().length ? optionId(active()) : undefined}
          aria-label={commandMenuCopy.search}
          placeholder={commandMenuCopy.placeholder}
          autocomplete="off"
          spellcheck={false}
          value={query()}
          onInput={event => {
            setQuery(event.currentTarget.value);
            highlight(0, true);
          }}
          onKeyDown={onKeyDown}
        />
        <span class={hint}>{commandMenuCopy.hint}</span>
      </div>
      <ul
        id={`${id}-list`}
        class={listbox}
        role="listbox"
        aria-label={commandMenuCopy.list}
      >
        <For
          each={rows()}
          fallback={
            <li class={empty} role="presentation">
              {commandMenuCopy.empty}
            </li>
          }
        >
          {(row, index) => (
            <CommandOption
              row={row}
              id={optionId(index())}
              active={active() === index()}
              editor={props.editor}
              ref={element => (options[index()] = element)}
              onHover={() => {
                if (active() !== index()) highlight(index(), true);
              }}
              onRun={() => run(row.command)}
            />
          )}
        </For>
      </ul>
    </div>
  );
}

type CommandOptionProps = {
  row: CommandRow;
  id: string;
  active: boolean;
  editor: HeroEditor;
  ref: (element: HTMLLIElement) => void;
  onHover: () => void;
  onRun: () => void;
};

function CommandOption(props: CommandOptionProps) {
  return (
    <>
      <Show when={props.row.startsGroup}>
        <li class={`${groupClass} ${styles.group}`} role="presentation">
          {props.row.group}
        </li>
      </Show>
      <li
        ref={element => props.ref(element)}
        id={props.id}
        class={item}
        role="option"
        aria-selected={props.active}
        data-highlighted={props.active ? '' : undefined}
        onPointerMove={() => props.onHover()}
        onClick={() => props.onRun()}
      >
        <span class={leading} aria-hidden="true">
          <Lead row={props.row} editor={props.editor} />
        </span>
        <span class={itemLabel}>{props.row.command.label}</span>
        <Show when={detailOf(props.row.command, props.editor)}>
          {detail => <span class={itemDescription}>{detail()}</span>}
        </Show>
      </li>
    </>
  );
}

function detailOf(command: Command, editor: HeroEditor) {
  if (isCurrent(command, editor)) return commandMenuCopy.current;
  return command.kind === 'action' ? undefined : command.detail;
}

function leadIcon(command: Command): JSX.Element {
  if (command.kind === 'link') return <ExternalIcon />;
  if (command.kind === 'action') return <ActionIcon />;
  if (command.control === 'size') return <SizeIcon />;
  return <WindowIcon />;
}

function Lead(props: {row: CommandRow; editor: HeroEditor}) {
  const swatch = () => swatchOf(props.row.command, props.editor);
  return (
    <Show when={swatch()} fallback={leadIcon(props.row.command)}>
      {fill => <span class={styles.swatch} style={{background: fill()}} />}
    </Show>
  );
}
