import {useI18n} from '@codeimage/locale';
import {OptionCardGroup} from '@codeui/solid/option-card';
import type {JSX} from '@solidjs/web';
import {createMemo} from 'solid-js';
import type {AppLocaleEntries} from '../../../i18n';
import * as styles from './choice-cards.css';

interface CardOption<T extends string> {
  readonly id: T;
  readonly name: string;
  readonly hint: string;
}

export function ChoiceCards<T extends string>(props: {
  label: string;
  options: readonly CardOption<T>[];
  value: T;
  default: T;
  onChange: (value: T) => void;
  preview: (option: CardOption<T>) => JSX.Element;
}) {
  const [t] = useI18n<AppLocaleEntries>();
  const items = createMemo(() =>
    props.options.map(option => ({
      value: option.id,
      label: option.name,
      description: option.hint,
      get badge() {
        return option.id === props.default ? t('editor.default') : undefined;
      },
      get preview() {
        return props.preview(option);
      },
    })),
  );
  return (
    <OptionCardGroup
      items={items()}
      class={styles.cards}
      classes={{itemLabel: styles.cardLabel, preview: styles.preview}}
      data-count={props.options.length}
      aria-label={props.label}
      value={props.value}
      onChange={props.onChange}
    />
  );
}
