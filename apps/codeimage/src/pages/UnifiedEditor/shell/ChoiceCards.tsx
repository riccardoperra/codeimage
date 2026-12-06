import {useI18n} from '@codeimage/locale';
import type {JSX} from '@solidjs/web';
import {RadioGroup} from '@ui/RadioGroup/RadioGroup';
import {For, Show} from 'solid-js';
import type {AppLocaleEntries} from '../../../i18n';
import * as styles from './choice-cards.css';
import {tag} from './settings.css';

interface CardOption<T extends string> {
  readonly id: T;
  readonly name: string;
  readonly hint: string;
}

export function ChoiceCards<T extends string>(props: {
  label: string;
  options: readonly CardOption<T>[];
  value: string;
  default: T;
  onChange: (value: T) => void;
  preview: (option: CardOption<T>) => JSX.Element;
}) {
  const [t] = useI18n<AppLocaleEntries>();
  return (
    <RadioGroup
      class={styles.cards}
      data-count={props.options.length}
      aria-label={props.label}
      value={props.value}
      onChange={value => props.onChange(value as T)}
    >
      <For each={props.options}>
        {option => (
          <RadioGroup.Item value={option.id} class={styles.card}>
            <RadioGroup.ItemInput />
            <RadioGroup.ItemLabel class={styles.cardLabel}>
              <span class={styles.preview} aria-hidden="true">
                {props.preview(option)}
              </span>
              <span class={styles.cardText}>
                <span class={styles.cardName}>
                  <span>{option.name}</span>
                  <Show when={option.id === props.default}>
                    <span class={tag}>{t('editor.default')}</span>
                  </Show>
                </span>
                <span class={styles.cardHint}>{option.hint}</span>
              </span>
            </RadioGroup.ItemLabel>
          </RadioGroup.Item>
        )}
      </For>
    </RadioGroup>
  );
}
