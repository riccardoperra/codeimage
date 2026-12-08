import {useI18n} from '@codeimage/locale';
import {Button, IconButton} from '@codeui/solid';
import {useModality} from '@core/hooks/isMobile';
import {useWebshare} from '@core/hooks/use-webshare';
import {editorNotifications} from '@ui/notifications';
import type {Component} from 'solid-js';
import {createMemo, Show} from 'solid-js';
import {isKeyOwnedByFocus, useHotkey} from '../../hooks/use-hotkey';
import type {AppLocaleEntries} from '../../i18n';
import {ShareIcon} from '../Icons/ShareIcon';

interface ShareButtonProps {
  showLabel?: boolean;
  url?: string;
}

export const ShareButton: Component<ShareButtonProps> = props => {
  const modality = useModality();
  const [, shareable, share] = useWebshare();
  const canShare = createMemo(() => shareable(getData()));
  const canCopy = typeof navigator.clipboard?.writeText === 'function';
  const [t] = useI18n<AppLocaleEntries>();
  const label = () => t(canShare() ? 'toolbar.share' : 'toolbar.copyLink');

  function getData() {
    return {
      title: document.title,
      url: props.url ?? window.location.href,
    };
  }

  async function onShare() {
    const data = getData();
    try {
      const shared = share(data);
      if (shared) {
        await shared;
        return;
      }
      if (!canCopy) return;
      await navigator.clipboard.writeText(data.url);
      editorNotifications.show({
        tone: 'success',
        description: () => t('canvas.linkGeneratedToClipboard'),
        theme: 'page',
        duration: 2000,
      });
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      editorNotifications.show({
        tone: 'danger',
        description: () => t('toolbar.shareError'),
        theme: 'page',
      });
    }
  }

  async function enterEvent(event: KeyboardEvent) {
    if (isKeyOwnedByFocus(event) || (!canShare() && !canCopy)) return;
    event.preventDefault();
    await onShare();
  }

  useHotkey(document.body, {'Control+Shift+C': enterEvent});

  return (
    <Show when={canShare() || canCopy}>
      <Show
        fallback={
          <IconButton
            size={modality === 'full' ? 'sm' : 'xs'}
            variant={'secondary'}
            aria-label={label()}
            title={label()}
            onClick={onShare}
          >
            <ShareIcon size={'sm'} />
          </IconButton>
        }
        when={props.showLabel}
      >
        <Button
          variant={'secondary'}
          onClick={onShare}
          size={modality === 'full' ? 'sm' : 'xs'}
          leftIcon={<ShareIcon size={'sm'} />}
        >
          {label()}
        </Button>
      </Show>
    </Show>
  );
};
