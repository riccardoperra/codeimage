import {useI18n} from '@codeimage/locale';
import {getThemeStore} from '@codeimage/store/theme/theme.store';
import {Show} from 'solid-js';
import type {AppLocaleEntries} from '../../../i18n';
import type {EditorControlsModel} from '../model';
import * as styles from './picker.css';

export function ThemeCredit(props: {model: EditorControlsModel}) {
  const [t] = useI18n<AppLocaleEntries>();
  const store = getThemeStore();
  const credit = () => {
    const applied = props.model.themes().find(theme => theme.active());
    if (!applied) return undefined;
    const resource = store.getThemeResource(applied.id)?.[0];
    const author =
      resource?.state === 'ready' ? resource()?.properties.author : undefined;
    return author ? {theme: applied.name, ...author} : undefined;
  };
  return (
    <Show when={credit()}>
      {current => (
        <p class={styles.credit}>
          <Show
            when={current().url}
            fallback={t('editor.themeCredit', {
              theme: current().theme,
              author: current().name,
            })}
          >
            {url => (
              <a
                class={styles.creditLink}
                href={url()}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('editor.themeCredit', {
                  theme: current().theme,
                  author: current().name,
                })}
                <span aria-hidden="true"> ↗</span>
              </a>
            )}
          </Show>
        </p>
      )}
    </Show>
  );
}
