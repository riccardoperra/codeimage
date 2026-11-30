import {lazy, onCleanup, onMount, Show, Suspense} from 'solid-js';
import type {HeroEditor} from '~/sections/Hero/heroEditor';
import styles from './CommandMenu.module.css';
import type {CommandMenuController} from './createCommandMenu';
import {loadCommandMenuPanel} from './loadPanel';
import {isApplePlatform} from './platform';

const CommandMenuPanel = lazy(loadCommandMenuPanel);

const textInputTypes = new Set([
  'text',
  'search',
  'email',
  'url',
  'tel',
  'password',
  'number',
]);

function isTextEntry(element: Element) {
  if (element instanceof HTMLTextAreaElement) return true;
  if (element instanceof HTMLSelectElement) return true;
  if (element instanceof HTMLInputElement)
    return textInputTypes.has(element.type);
  return element instanceof HTMLElement && element.isContentEditable;
}

function belongsElsewhere(target: EventTarget | null, host?: HTMLElement) {
  if (!(target instanceof Element) || host?.contains(target)) return false;
  if (target.closest('[data-command-menu-trigger]')) return false;
  if (isTextEntry(target)) return true;
  if (target.getAttribute('aria-expanded') === 'true') return true;
  return target.closest('[role="dialog"]') !== null;
}

function isMenuShortcut(event: KeyboardEvent) {
  const modifier = isApplePlatform() ? event.metaKey : event.ctrlKey;
  return (
    modifier &&
    !event.altKey &&
    !event.shiftKey &&
    event.key.toLowerCase() === 'k'
  );
}

export type CommandMenuProps = {
  controller: CommandMenuController;
  editor: HeroEditor;
  reveal?: () => void;
};

export function CommandMenu(props: CommandMenuProps) {
  let host: HTMLDivElement | undefined;

  onMount(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Meta' || event.key === 'Control') {
        props.controller.prefetch();
        return;
      }
      if (!isMenuShortcut(event) || belongsElsewhere(event.target, host)) {
        return;
      }
      event.preventDefault();
      props.controller.toggle(document.activeElement);
    };
    document.addEventListener('keydown', onKeyDown);
    onCleanup(() => document.removeEventListener('keydown', onKeyDown));
  });

  return (
    <div ref={host} class={styles.host}>
      <Show when={props.controller.requested()}>
        <Suspense>
          <Show when={props.controller.isOpen()}>
            <CommandMenuPanel
              controller={props.controller}
              editor={props.editor}
              reveal={props.reveal}
            />
          </Show>
        </Suspense>
      </Show>
    </div>
  );
}
