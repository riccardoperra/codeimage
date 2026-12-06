import {useI18n} from '@codeimage/locale';
import {Show} from 'solid-js';
import type {AppLocaleEntries} from '../../../i18n';
import {SwitchField} from '../controls/fields';
import type {EditorControlsModel, SegmentedControl} from '../model';
import * as styles from './picker.css';

export function ThemeWashToggle(props: {model: EditorControlsModel}) {
  const [t] = useI18n<AppLocaleEntries>();
  const surface = (): SegmentedControl | undefined => {
    const control = props.model.control('window.surface');
    return control?.kind === 'segmented' ? control : undefined;
  };
  return (
    <Show when={surface()}>
      {control => (
        <div class={styles.wash}>
          <div class={styles.washText}>
            <label class={styles.washLabel} for="theme-picker-wash">
              {t('frame.surfaceWash')}
            </label>
            <span class={styles.washHint}>
              {t('editor.washHint', {
                window: t('frame.terminal'),
                surface: t('frame.windowSurface'),
              })}
            </span>
          </div>
          <SwitchField
            id="theme-picker-wash"
            checked={control().value() === 'wash'}
            onChange={on => control().set(on ? 'wash' : 'solid')}
          />
        </div>
      )}
    </Show>
  );
}
