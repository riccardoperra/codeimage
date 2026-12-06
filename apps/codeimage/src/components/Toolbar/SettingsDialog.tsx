import {useI18n} from '@codeimage/locale';
import {EditorConfigStore} from '@codeimage/store/editor/config.store';
import {useStore} from 'statebuilder';
import {ExperimentalChip} from '@ui/ExperimentalChip/ExperimentalChip';
import {getUiStore} from '@codeimage/store/ui';
import {
  Box,
  FieldLabel,
  FlexField,
  HStack,
  Text,
  themeVars,
  VStack,
} from '@codeimage/ui';
import {RadioGroup} from '@ui/RadioGroup/RadioGroup';
import {Button, RadioList, RadioListItem} from '@codeui/solid';
import {Dialog, DialogPanelContent, DialogPanelFooter} from '@ui/Dialog';
import {appEnvironment} from '@core/configuration';
import {getUmami} from '@core/constants/umami';
import type {ControlledDialogProps} from '@core/hooks/createControlledDialog';
import {createSignal, For, Match, Switch} from 'solid-js';
import type {AppLocaleEntries} from '../../i18n';
import {COLOUR_MODES} from '../../theme/appearance';
import * as styles from './SettingsDialog.css';
import {getWhatsNew} from '../../state/whats-new';

type SettingsDialogProps = ControlledDialogProps;

export function SettingsDialog(props: SettingsDialogProps) {
  const [page] = createSignal<'general' | 'account'>('general');
  const ui = getUiStore();
  const config = useStore(EditorConfigStore);
  const {locales} = appEnvironment;

  const [t] = useI18n<AppLocaleEntries>();

  return (
    <Dialog
      size={'lg'}
      {...props}
      title={'Settings'}
      open={props.isOpen}
      onOpenChange={props.onOpenChange}
    >
      <DialogPanelContent>
        <Box display={'flex'}>
          <div class={styles.dialogContent}>
            <Switch>
              <Match when={page() === 'general'}>
                <VStack spacing={'8'} flexGrow={1}>
                  <FlexField>
                    <RadioList
                      label={t('editor.colourMode')}
                      size="md"
                      value={ui.get.themeMode}
                      onChange={value => {
                        const mode = COLOUR_MODES.find(
                          option => option.id === value,
                        );
                        if (mode) ui.setThemeMode(mode.id);
                      }}
                    >
                      <For each={COLOUR_MODES}>
                        {mode => (
                          <RadioListItem value={mode.id} label={t(mode.name)} />
                        )}
                      </For>
                    </RadioList>
                  </FlexField>
                  <FlexField>
                    <HStack spacing={'2'} alignItems={'center'}>
                      <FieldLabel size={'sm'} for={'rendering-engine'}>
                        {t('rendering.engine')}
                      </FieldLabel>
                      <ExperimentalChip />
                    </HStack>
                    <HStack spacing={'3'} alignItems={'center'}>
                      <button
                        id={'rendering-engine'}
                        type={'button'}
                        role={'switch'}
                        aria-label={t('rendering.useTakumi')}
                        aria-checked={
                          config.get.renderer === 'takumi' ? 'true' : 'false'
                        }
                        onClick={() => {
                          config.setRenderer(
                            config.get.renderer === 'takumi'
                              ? 'dom-export'
                              : 'takumi',
                          );
                          getWhatsNew().seen('takumi');
                        }}
                        style={{
                          position: 'relative',
                          width: '55px',
                          height: '25px',
                          border: 'none',
                          'border-radius': '999px',
                          cursor: 'pointer',
                          'background-color':
                            config.get.renderer === 'takumi'
                              ? themeVars.backgroundColor.indigo['500']
                              : themeVars.backgroundColor.indigo['300'],
                        }}
                      >
                        <span
                          aria-hidden={'true'}
                          style={{
                            position: 'absolute',
                            left: '5px',
                            top: '5px',
                            width: '15px',
                            height: '15px',
                            'border-radius': '50%',
                            background: 'white',
                            transition: 'transform .2s',
                            transform:
                              config.get.renderer === 'takumi'
                                ? 'translateX(27.5px)'
                                : 'none',
                          }}
                        />
                      </button>
                      <Text>{t('rendering.takumi')}</Text>
                    </HStack>
                  </FlexField>
                  <FlexField size={'lg'}>
                    <RadioGroup
                      aria-label="Locale"
                      onChange={value => {
                        const locale = locales.find(item => item === value);
                        if (!locale) return;
                        ui.setLocale(locale);
                        getUmami().track('change-app-language', {locale});
                      }}
                      value={ui.get.locale}
                    >
                      <For each={locales}>
                        {locale => (
                          <RadioGroup.Item value={locale}>
                            <RadioGroup.ItemInput />
                            <RadioGroup.ItemLabel>
                              {t(`locales.${locale}`)}
                            </RadioGroup.ItemLabel>
                          </RadioGroup.Item>
                        )}
                      </For>
                    </RadioGroup>
                  </FlexField>
                </VStack>
              </Match>
            </Switch>
          </div>
        </Box>
      </DialogPanelContent>
      <DialogPanelFooter>
        <HStack spacing={'2'} justifyContent={'flexEnd'}>
          <Button
            size={'md'}
            type="button"
            variant={'secondary'}
            onClick={() => props.onOpenChange(false)}
          >
            {t('common.close')}
          </Button>
        </HStack>
      </DialogPanelFooter>
    </Dialog>
  );
}
