import {type Accessor, createSignal} from 'solid-js';
import {loadCommandMenuPanel} from './loadPanel';

export type CommandMenuController = {
  readonly isOpen: Accessor<boolean>;
  readonly requested: Accessor<boolean>;
  open(opener?: Element | null): void;
  close(returnFocus: boolean): void;
  toggle(opener?: Element | null): void;
  prefetch(): void;
};

export function createCommandMenu(): CommandMenuController {
  const [isOpen, setOpen] = createSignal(false);
  const [requested, setRequested] = createSignal(false);
  let opener: HTMLElement | undefined;

  const open = (from?: Element | null) => {
    opener = from instanceof HTMLElement ? from : undefined;
    setRequested(true);
    setOpen(true);
  };

  const close = (returnFocus: boolean) => {
    if (!isOpen()) return;
    setOpen(false);
    if (returnFocus && opener?.isConnected) opener.focus({preventScroll: true});
  };

  return {
    isOpen,
    requested,
    open,
    close,
    toggle: from => (isOpen() ? close(true) : open(from)),
    prefetch: () => void loadCommandMenuPanel(),
  };
}
