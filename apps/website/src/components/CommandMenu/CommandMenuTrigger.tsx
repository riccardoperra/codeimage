import {createSignal, onMount, Show} from 'solid-js';
import {Button} from '../Button/Button';
import type {CommandMenuController} from './createCommandMenu';
import {SearchIcon} from './icons';
import {ModKey} from './ModKey';
import {isApplePlatform} from './platform';

export type CommandMenuTriggerProps = {
  controller: CommandMenuController;
  label: string;
  search?: boolean;
  class?: string;
};

export function CommandMenuTrigger(props: CommandMenuTriggerProps) {
  const [shortcut, setShortcut] = createSignal('Control+K');
  onMount(() => setShortcut(isApplePlatform() ? 'Meta+K' : 'Control+K'));
  return (
    <Button
      size="sm"
      variant="secondary"
      class={props.class}
      data-command-menu-trigger=""
      aria-haspopup="dialog"
      aria-expanded={props.controller.isOpen()}
      aria-keyshortcuts={shortcut()}
      onPointerEnter={() => props.controller.prefetch()}
      onFocus={() => props.controller.prefetch()}
      onClick={event => props.controller.toggle(event.currentTarget)}
    >
      <Show when={props.search}>
        <SearchIcon />
      </Show>
      {props.label}
      <ModKey />
    </Button>
  );
}
