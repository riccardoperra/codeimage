import {useI18n} from '@codeimage/locale';
import {getThemeStore} from '@codeimage/store/theme/theme.store';
import {Show} from 'solid-js';
import type {AppLocaleEntries} from '../../../i18n';
import * as picker from './picker.css';

export function ThemeAuthor(props: {themeId: string}) {
  const [t] = useI18n<AppLocaleEntries>();
  const store = getThemeStore();
  const author = () => {
    const resource = store.getThemeResource(props.themeId)?.[0];
    return resource?.state === 'ready'
      ? resource()?.properties.author?.name
      : undefined;
  };
  return (
    <Show when={author()}>
      {name => (
        <span class={picker.author}>
          {t('editor.themeBy', {author: name()})}
        </span>
      )}
    </Show>
  );
}
