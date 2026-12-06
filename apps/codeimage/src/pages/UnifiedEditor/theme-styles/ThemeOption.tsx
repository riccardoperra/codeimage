import {useI18n} from '@codeimage/locale';
import {getThemeStore} from '@codeimage/store/theme/theme.store';
import {HoverCard, HoverCardContent, HoverCardTrigger} from '@codeui/solid';
import type {JSX} from '@solidjs/web';
import {Show} from 'solid-js';
import type {AppLocaleEntries} from '../../../i18n';
import type {ThemeEntry} from '../model';
import type {ThemeBrowser} from './browser';
import * as styles from './picker.css';

const LIST = '[data-theme-list]';

function panelSide(anchor: Element | undefined) {
  const list = anchor?.closest(LIST)?.getBoundingClientRect();
  if (!list) return 'left-start';
  return list.left + list.width / 2 > window.innerWidth / 2
    ? 'left-start'
    : 'right-start';
}

function besidePanel(anchor?: HTMLElement) {
  if (!anchor) return undefined;
  const option = anchor.getBoundingClientRect();
  const list = anchor.closest(LIST)?.getBoundingClientRect() ?? option;
  return {x: list.x, y: option.y, width: list.width, height: option.height};
}

export function ThemeOption(props: {
  theme: ThemeEntry;
  browser: ThemeBrowser;
  class: string;
  children: JSX.Element;
}) {
  const [t] = useI18n<AppLocaleEntries>();
  const store = getThemeStore();
  const author = () => {
    const resource = store.getThemeResource(props.theme.id)?.[0];
    return resource?.state === 'ready'
      ? resource()?.properties.author
      : undefined;
  };
  let trigger: HTMLElement | undefined;
  return (
    <HoverCard
      open={author() ? undefined : false}
      placement={panelSide(trigger)}
      getAnchorRect={besidePanel}
      gutter={28}
      flip={false}
    >
      <HoverCardTrigger
        as="button"
        ref={(element: HTMLElement) => (trigger = element)}
        {...props.browser.optionProps(props.theme)}
        class={props.class}
      >
        {props.children}
      </HoverCardTrigger>
      <Show when={author()}>
        {current => (
          <HoverCardContent class={styles.author}>
            <span class={styles.authorName}>{props.theme.name}</span>
            <Show
              when={current().url}
              fallback={t('editor.themeAuthor', {author: current().name})}
            >
              {url => (
                <a
                  class={styles.authorLink}
                  href={url()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('editor.themeAuthor', {author: current().name})}
                  <span aria-hidden="true"> ↗</span>
                </a>
              )}
            </Show>
          </HoverCardContent>
        )}
      </Show>
    </HoverCard>
  );
}
