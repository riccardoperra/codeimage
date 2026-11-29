import {useI18n} from '@codeimage/locale';
import {getRootEditorStore} from '@codeimage/store/editor';
import {getFrameState} from '@codeimage/store/editor/frame';
import {getTerminalState} from '@codeimage/store/editor/terminal';
import {getPresetsStore} from '@codeimage/store/presets/presets';
import type {PresetData} from '@codeimage/store/presets/types';
import {getUiStore} from '@codeimage/store/ui';
import {Box, Text} from '@codeimage/ui';
import {editorNotifications} from '@ui/notifications';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuTrigger,
} from '@ui/DropdownMenu';
import {Button, IconButton, Tooltip} from '@codeui/solid';
import {getUmami} from '@core/constants/umami';
import {formatDistanceToNow} from '@core/helpers/date';
import {createControlledDialog} from '@core/hooks/createControlledDialog';
import {ConfirmDialog} from '@ui/ConfirmDialog/ConfirmDialog';
import {RenameContentDialog} from '@ui/ConfirmDialog/RenameContentDialog';
import clsx from 'clsx';
import type {ParentComponent} from 'solid-js';
import {Errored, For, Show, Loading} from 'solid-js';
import type {AppLocaleEntries} from '../../../i18n';
import {CloudIcon} from '../../../components/Icons/CloudIcon';
import {DotHorizontalIcon} from '../../../components/Icons/DotVertical';
import {PanelDivider} from '../../../components/PropertyEditor/PanelDivider';
import {ThemeBoxSkeleton} from '../../../components/ThemeSwitcher/ThemeBoxSkeleton';
import type {ThemeSwitcherVariant} from '../../../components/ThemeSwitcher/ThemeSwitcher.css';
import {EmptyPresetFallback} from './EmptyPresetFallback';
import {PresetPreview} from '../../../components/Presets/PresetPreview/PresetPreview';
import {PresetUpdateDialog} from '../../../components/Presets/PresetUpdateDialog';
import {CopyCliConfigMenuItem} from '../../../components/Presets/CopyCliConfigMenuItem';
import * as styles from '../../../components/Presets/PresetSwitcher/PresetSwitcher.css';
import {PresetTooltipContent} from './PresetTooltipContent';

/** The user's presets. The panel around it owns the title. */
export const PresetSwitcher: ParentComponent<ThemeSwitcherVariant> = props => {
  const terminal = getTerminalState();
  const editor = getRootEditorStore();
  const frame = getFrameState();
  const [t] = useI18n<AppLocaleEntries>();
  const locale = () => getUiStore().get.locale;
  const presetsStore = getPresetsStore();

  const onSelectTheme = (data: PresetData) => {
    editor.actions.setFromPreset(data.editor);
    frame.setFromPreset(data.frame);
    terminal.setFromPreset(data.terminal);
    getUmami().track('select-preset-theme');
  };

  const exampleCode =
    'function Preview() {\n' +
    ' const [get, set] = \n' +
    '   createSignal(0);\n' +
    '}';

  const classes = () => clsx(styles.box);

  const openDialog = createControlledDialog();

  return (
    <Box class={classes()}>
      <div class={styles.fixedTitle}>
        <Box display={'flex'} justifyContent={'flexEnd'} alignItems={'center'}>
          <Tooltip
            content={<PresetTooltipContent />}
            disabled={!presetsStore.bridge.reachPresetLimit()}
            placement="bottom"
          >
            <Button
              size={'xs'}
              variant={'primary'}
              onClick={() => {
                openDialog(RenameContentDialog, {
                  title: t('presets.addPreset.confirmTitle'),
                  message: t('presets.addPreset.confirmMessage'),
                  onConfirm: async name => {
                    presetsStore.actions.addNewPreset({name});
                  },
                });
              }}
              disabled={presetsStore.bridge.reachPresetLimit()}
            >
              {t('presets.addPreset.label')}
            </Button>
          </Tooltip>
        </Box>
        <PanelDivider />
      </div>

      <div class={styles.grid({orientation: props.orientation})}>
        <Loading
          fallback={
            <>
              <ThemeBoxSkeleton />
            </>
          }
        >
          <For
            each={presetsStore.sortedPresets()}
            fallback={<EmptyPresetFallback />}
          >
            {theme => {
              function openUpdateDialog() {
                openDialog(PresetUpdateDialog, {
                  currentPreset: theme.data,
                  presetToCompare: presetsStore.bridge.getPresetDataFromState(),
                  onConfirm: async () => {
                    presetsStore.actions.updatePresetWithCurrentState({
                      preset: theme,
                    });
                  },
                });
              }

              return (
                <Loading fallback={<ThemeBoxSkeleton />}>
                  <div>
                    <li
                      class={styles.item}
                      onClick={event => {
                        const target = event.target;
                        if (
                          target instanceof Element &&
                          event.currentTarget.contains(target) &&
                          !target.closest('button')
                        )
                          onSelectTheme(theme.data);
                      }}
                    >
                      <Errored fallback={<ThemeBoxSkeleton />}>
                        <PresetPreview code={exampleCode} data={theme.data} />
                      </Errored>

                      <Box
                        display={'flex'}
                        justifyContent={'spaceBetween'}
                        marginTop={4}
                      >
                        <div>
                          <Text weight={'semibold'}>{theme.name}</Text>
                          <Box marginTop={2}>
                            <Text size={'xs'}>
                              {t('dashboard.updated')}{' '}
                              {formatDistanceToNow(
                                locale(),
                                theme.updatedAt as string,
                              )}
                            </Text>
                          </Box>
                        </div>
                        <div>
                          <DropdownMenu>
                            <DropdownMenuTrigger
                              as={IconButton}
                              aria-label={t('editor.presetMenu')}
                              variant={'secondary'}
                              size={'xs'}
                            >
                              <DotHorizontalIcon size={'md'} />
                            </DropdownMenuTrigger>
                            <DropdownMenuPortal>
                              <DropdownMenuContent>
                                <DropdownMenuItem
                                  onClick={() => openUpdateDialog()}
                                >
                                  {t('presets.updatePreset.label')}
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onClick={() => {
                                    openDialog(RenameContentDialog, {
                                      title: t(
                                        'presets.renamePreset.confirmTitle',
                                      ),
                                      message: t(
                                        'presets.renamePreset.confirmMessage',
                                      ),
                                      initialValue: theme.name,
                                      onConfirm: async newName => {
                                        presetsStore.actions.updatePresetName({
                                          preset: theme,
                                          newName,
                                        });
                                      },
                                    });
                                  }}
                                >
                                  {t('presets.renamePreset.label')}
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onClick={() => {
                                    presetsStore.actions.copyLink(theme);
                                    editorNotifications.show({
                                      tone: 'success',
                                      description: t('presets.share.confirm'),
                                      theme: 'page',
                                      duration: 2000,
                                    });
                                  }}
                                >
                                  {t('presets.share.label')}
                                </DropdownMenuItem>
                                <CopyCliConfigMenuItem data={theme.data} />
                                <DropdownMenuItem
                                  onClick={() => {
                                    openDialog(ConfirmDialog, {
                                      title: t(
                                        'presets.deletePreset.confirmTitle',
                                      ),
                                      message: t(
                                        'presets.deletePreset.confirmMessage',
                                      ),
                                      onConfirm: () => {
                                        presetsStore.actions.deletePreset(
                                          theme,
                                        );
                                      },
                                      actionType: 'danger' as const,
                                    });
                                  }}
                                >
                                  {t('presets.deletePreset.label')}
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenuPortal>
                          </DropdownMenu>
                        </div>
                      </Box>
                      <Show when={presetsStore.bridge.canSyncPreset(theme)}>
                        <Box
                          display={'flex'}
                          justifyContent={'flexEnd'}
                          paddingTop={3}
                        >
                          <Button
                            variant={'secondary'}
                            block
                            size={'sm'}
                            leftIcon={<CloudIcon />}
                            onClick={(e: MouseEvent) => {
                              e.preventDefault();
                              e.stopPropagation();
                              presetsStore.actions.syncPreset(theme);
                            }}
                          >
                            {t('presets.sync.label')}
                          </Button>
                        </Box>
                      </Show>
                    </li>
                  </div>
                </Loading>
              );
            }}
          </For>
        </Loading>
      </div>
    </Box>
  );
};
