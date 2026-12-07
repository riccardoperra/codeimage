import {useI18n} from '@codeimage/locale';
import {getRootEditorStore} from '@codeimage/store/editor';
import {icons} from '@ui/kit-icons';
import {Button, IconButton} from '@codeui/solid';
import * as Popover from '@codeui/solid/popover/parts';
import {Dialog, Content as DialogContent} from '@ui/Dialog/parts';
import type {JSX} from '@solidjs/web';
import type {Accessor} from 'solid-js';
import {
  createEffect,
  createSignal,
  untrack,
  For,
  Show,
  onCleanup,
  onSettled,
} from 'solid-js';
import {HintIcon} from '../../../components/Icons/Hint';
import {isKeyOwnedByFocus} from '../../../hooks/use-hotkey';
import type {AppLocaleEntries} from '../../../i18n';
import {commandMenu} from '../command-menu/state';
import * as styles from './shortcut-help.css';
import {bindEditorShortcuts, shortcutHelpKey, shortcuts} from './shortcuts';

const [open, setOpen] = createSignal(false);
export const shortcutHelp = {open: () => setOpen(true)};

export function ShortcutHelp(props: {
  editable: boolean;
  canvas?: Accessor<HTMLElement | undefined>;
}) {
  const [t] = useI18n<AppLocaleEntries>();
  const [trigger, setTrigger] = createSignal<HTMLButtonElement>();
  let panel: HTMLDivElement | undefined;
  const [clear, setClear] = createSignal(true);
  let opener: HTMLElement | undefined;
  const close = () => setOpen(false);
  const show = () => setOpen(true);
  const restoreFocus = (event: Event) => {
    event.preventDefault();
    if (clear()) trigger()?.focus();
    else
      (opener?.isConnected
        ? opener
        : document.querySelector<HTMLElement>('[data-settings-trigger]')
      )?.focus();
  };
  bindEditorShortcuts(() => props.editable);
  onCleanup(commandMenu.beforeOpen(close));
  onCleanup(close);
  createEffect(
    () => [props.canvas?.(), trigger()] as const,
    ([canvas, anchor]) => {
      if (!canvas || !anchor) return;
      const measure = () => {
        const frame = canvas.querySelector('[data-fit-scale]');
        if (!frame) return;
        const a = anchor.getBoundingClientRect();
        const b = frame.getBoundingClientRect();
        const c = canvas.getBoundingClientRect();
        setClear(
          a.right <= c.right - 12 &&
            a.bottom <= c.bottom - 12 &&
            !(
              a.left < b.right + 8 &&
              a.right > b.left - 8 &&
              a.top < b.bottom + 8 &&
              a.bottom > b.top - 8
            ),
        );
      };
      const observer = new ResizeObserver(measure);
      observer.observe(canvas);
      const frame = canvas.querySelector('[data-fit-scale]');
      if (frame) observer.observe(frame);
      observer.observe(anchor);
      measure();
      return () => observer.disconnect();
    },
  );
  onSettled(() => {
    const keydown = (event: KeyboardEvent) => {
      if (
        !untrack(() => props.editable) ||
        event.key !== shortcutHelpKey ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        getRootEditorStore().state.options.focused ||
        isKeyOwnedByFocus(event)
      )
        return;
      event.preventDefault();
      opener =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : undefined;
      setOpen(value => !value);
    };
    window.addEventListener('keydown', keydown);
    return () => window.removeEventListener('keydown', keydown);
  });
  return (
    <span
      class={`${styles.host} ${props.canvas ? styles.canvasEntry : ''}`}
      data-shortcut-help
    >
      <Button
        class={props.canvas ? styles.canvasButton : styles.button}
        ref={element => setTrigger(element)}
        style={{visibility: clear() ? undefined : 'hidden'}}
        size="sm"
        variant="secondary"
        ghost
        aria-label={t('shortcut.buttonAction')}
        title={t('shortcut.buttonAction')}
        aria-haspopup="dialog"
        aria-expanded={open() ? 'true' : 'false'}
        onClick={show}
      >
        <Show when={props.canvas} fallback={<HintIcon size="sm" />}>
          {t('editor.shortcuts')}
          <kbd class={styles.key}>{shortcutHelpKey}</kbd>
        </Show>
      </Button>
      <Show
        when={props.canvas}
        fallback={
          <Dialog open={open()} onOpenChange={setOpen} modal>
            <Dialog.Portal>
              <Dialog.Overlay class={styles.backdrop} />
              <DialogContent
                class={styles.content}
                data-shortcut-overlay
                onCloseAutoFocus={restoreFocus}
              >
                <ShortcutList
                  close={close}
                  title={
                    <Dialog.Title>{t('shortcut.buttonAction')}</Dialog.Title>
                  }
                />
              </DialogContent>
            </Dialog.Portal>
          </Dialog>
        }
      >
        <Popover.Root
          open={open()}
          onOpenChange={setOpen}
          anchorRef={trigger}
          placement="bottom-start"
          gutter={8}
          overflowPadding={12}
        >
          <Popover.Portal>
            <Popover.Content
              class={styles.anchoredContent}
              data-shortcut-overlay
              ref={element => {
                panel = element;
              }}
              onOpenAutoFocus={event => {
                event.preventDefault();
                panel?.focus({preventScroll: true});
              }}
              onCloseAutoFocus={restoreFocus}
            >
              <ShortcutList
                close={close}
                title={
                  <Popover.Title class={styles.title}>
                    {t('shortcut.buttonAction')}
                  </Popover.Title>
                }
              />
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      </Show>
    </span>
  );
}

function ShortcutList(props: {title: JSX.Element; close: () => void}) {
  const [t] = useI18n<AppLocaleEntries>();
  return (
    <>
      <div class={styles.header}>
        {props.title}
        <IconButton
          size="sm"
          variant="secondary"
          ghost
          aria-label={t('common.close')}
          onClick={props.close}
        >
          <icons.CloseIcon />
        </IconButton>
      </div>
      <dl class={styles.list}>
        <For each={shortcuts}>
          {shortcut => (
            <>
              <dt class={styles.keyLabel}>{t(shortcut.label)}</dt>
              <dd class={styles.keys}>
                <For each={shortcut.key}>
                  {key => <kbd class={styles.key}>{key}</kbd>}
                </For>
              </dd>
            </>
          )}
        </For>
      </dl>
    </>
  );
}
