import {useI18n} from '@codeimage/locale';
import {icons} from '@ui/kit-icons';
import {Button, IconButton} from '@codeui/solid';
import {onCleanup} from 'solid-js';
import * as Popover from '@codeui/solid/popover/parts';
import type {AppLocaleEntries} from '../../../../i18n';
import {DownloadIcon} from '../../../../components/Icons/Download';
import type {ExportControlProps} from '../ExportControl';
import {AnimationExportContent} from '../export-animation-dialog';
import * as styles from '../export.css';

export function VideoExport(props: ExportControlProps & {onImage: () => void}) {
  const [t] = useI18n<AppLocaleEntries>();
  const animation = () => props.exporter.animation;
  let main: HTMLButtonElement | undefined;
  let content: HTMLElement | undefined;
  let opener: HTMLButtonElement | undefined;
  const open = (from?: HTMLButtonElement) => {
    opener = from;
    props.exporter.exportAnimation();
  };
  const start = () => props.exporter.startAnimation();
  const toggle = (value: boolean) => {
    if (value) open();
    else animation().close();
  };
  const interactOutside = (event: Event) => {
    if (animation().busy() || props.exporter.confirming())
      event.preventDefault();
  };
  const restoreOpener = (event: Event) => {
    const target = opener;
    opener = undefined;
    if (!target) return;
    const {activeElement, body} = target.ownerDocument;
    if (activeElement !== body && !content?.contains(activeElement)) return;
    event.preventDefault();
    target.focus({preventScroll: true});
  };
  onCleanup(() => animation().close());
  const disabled = () => !props.exporter.ready() || !animation().available();
  return (
    <div
      class={styles.group}
      role="group"
      aria-label={t('animation.export.video')}
      data-export
    >
      <Button
        ref={element => {
          main = element;
        }}
        class={styles.main}
        variant="primary"
        size={props.size}
        leftIcon={<DownloadIcon />}
        disabled={disabled()}
        onClick={() => open(main)}
        data-export-video
      >
        {t('animation.export.video')}
      </Button>
      <Popover.Root
        open={animation().open()}
        onOpenChange={toggle}
        placement="bottom-end"
        gutter={6}
      >
        <Popover.Trigger
          as={IconButton}
          class={styles.more}
          variant="primary"
          size={props.size}
          aria-label={t('editor.moreExport')}
          disabled={disabled()}
          data-export-menu
        >
          <icons.ChevronDownIcon width={16} height={16} aria-hidden="true" />
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content
            class={styles.videoPopover}
            ref={element => {
              content = element;
            }}
            onInteractOutside={interactOutside}
            onCloseAutoFocus={restoreOpener}
          >
            <Popover.Title>{t('animation.export.title')}</Popover.Title>
            <AnimationExportContent
              exporter={animation()}
              onStart={start}
              onImage={props.onImage}
            />
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </div>
  );
}
