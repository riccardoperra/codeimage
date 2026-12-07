import {useI18n} from '@codeimage/locale';
import {IconButton} from '@codeimage/ui';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@codeui/solid/dropdown-menu';
import {Show} from 'solid-js';
import {createDropdownFocus} from '../../../hooks/create-dropdown-focus';
import type {AppLocaleEntries} from '../../../i18n';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  MinusSquareIcon,
  TabPlusIcon,
  TrashIcon,
} from '../icons';
import {
  menuAnchor,
  menuOpen,
  setMenuAnchor,
  setMenuOpen,
  timelineActions,
} from './actions';
import {createTimelineInputRef} from './input';
import type {TimelineModel, TimelineStep} from './model';
import * as styles from './toolbar.css';

export function StepMenu(props: {step: TimelineStep; model: TimelineModel}) {
  const [t] = useI18n<AppLocaleEntries>();
  const inputRef = createTimelineInputRef();
  const focus = createDropdownFocus();
  const actions = timelineActions();
  const tab = () => props.model.tabOf(props.step.editorId);
  const tabIndex = () => props.step.tab - 1;
  const change = (open: boolean) => {
    if (open) {
      setMenuAnchor(null);
    } else {
      const point = menuAnchor();
      focus.restore(point?.opener);
      if (point?.opener) setMenuAnchor({...point, opener: undefined});
    }
    setMenuOpen(open);
  };
  const anchorRect = (trigger?: HTMLElement) => {
    const point = menuAnchor();
    return point
      ? new DOMRect(point.x, point.y)
      : trigger?.getBoundingClientRect();
  };
  return (
    <DropdownMenu
      open={menuOpen()}
      onOpenChange={change}
      placement="top-end"
      getAnchorRect={anchorRect}
      modal={false}
    >
      <DropdownMenuTrigger
        as={IconButton}
        ref={focus.setTrigger}
        class={styles.button}
        size="xs"
        theme="secondary"
        variant="link"
        aria-label={t('animation.timeline.more')}
        data-step-menu
      >
        •••
      </DropdownMenuTrigger>
      <DropdownMenuPortal>
        <DropdownMenuContent
          class={styles.menu}
          ref={element => {
            focus.setPanel(element);
            inputRef(element);
          }}
          data-animation-steps-menu
          aria-label={t('animation.timeline.more')}
        >
          <Show when={props.step.source.kind === 'script'}>
            <div class={styles.menuLabel} aria-hidden="true">
              {t('animation.timeline.stepNumber', {
                n: String(props.step.sub),
              })}
            </div>
            <DropdownMenuItem
              data-script-remove
              class={`${styles.menuItem} ${styles.danger}`}
              data-menu-danger
              onSelect={() => actions.removeStep(props.step)}
            >
              <MinusSquareIcon class={styles.menuIcon} />
              {t('animation.remove')}
            </DropdownMenuItem>
            <DropdownMenuSeparator class={styles.menuSeparator} />
          </Show>
          <div class={styles.menuLabel} aria-hidden="true">
            {t('animation.timeline.tabNumber', {n: String(props.step.tab)})} ·{' '}
            {tab()?.name}
          </div>
          <DropdownMenuItem
            class={styles.menuItem}
            disabled={tabIndex() <= 0}
            onSelect={() =>
              actions.moveTab(props.step.editorId, tabIndex() - 1)
            }
          >
            <ArrowLeftIcon class={styles.menuIcon} />
            {t('animation.moveEarlier')}
          </DropdownMenuItem>
          <DropdownMenuItem
            class={styles.menuItem}
            disabled={tabIndex() >= actions.tabCount() - 1}
            onSelect={() =>
              actions.moveTab(props.step.editorId, tabIndex() + 1)
            }
          >
            <ArrowRightIcon class={styles.menuIcon} />
            {t('animation.moveLater')}
          </DropdownMenuItem>
          <DropdownMenuItem
            class={styles.menuItem}
            disabled={!actions.canAddTab()}
            onSelect={actions.addTab}
          >
            <TabPlusIcon class={styles.menuIcon} />
            {t('animation.timeline.addTabAtEnd')}
          </DropdownMenuItem>
          <DropdownMenuItem
            disabled={!actions.canRemoveTab()}
            data-close-tab
            class={`${styles.menuItem} ${styles.danger}`}
            data-menu-danger
            onSelect={() => actions.removeTab(props.step.editorId)}
          >
            <TrashIcon class={styles.menuIcon} />
            {t('animation.timeline.removeTab')}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenuPortal>
    </DropdownMenu>
  );
}
