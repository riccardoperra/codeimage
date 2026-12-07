import {useI18n} from '@codeimage/locale';
import {getPresetsStore} from '@codeimage/store/presets/presets';
import {Box, LoadingCircle, Text, VStack} from '@codeimage/ui';
import {Button} from '@codeui/solid';
import {createControlledDialog} from '@core/hooks/createControlledDialog';
import {RenameContentDialog} from '@ui/ConfirmDialog/RenameContentDialog';
import type {AppLocaleEntries} from '../../../i18n';
import * as styles from '../../../pages/Dashboard/components/ProjectList/ProjectList.css';
import {EmptyBox} from '../../../components/Icons/EmptyBox';
import {PlusIcon} from '../../../components/Icons/PlusIcon';

export function EmptyPresetFallback() {
  const openDialog = createControlledDialog();
  const [t] = useI18n<AppLocaleEntries>();
  const presetsStore = getPresetsStore();

  return (
    <div class={styles.fallbackContainer}>
      <EmptyBox />

      <VStack spacing={'2'} marginTop={6}>
        <Text size={'xl'} class={styles.fallbackTextTitle}>
          {t('editor.noPresets')}
        </Text>
        <Box marginTop={5}>
          <Button
            size={'md'}
            variant={'primary'}
            leftIcon={
              presetsStore.actions.addNewPreset.loading ? (
                <LoadingCircle />
              ) : (
                <PlusIcon />
              )
            }
            onClick={event => {
              openDialog(
                RenameContentDialog,
                {
                  title: t('presets.addPreset.confirmTitle'),
                  message: t('presets.addPreset.confirmMessage'),
                  onConfirm: async name => {
                    presetsStore.actions.addNewPreset({name});
                  },
                },
                event.currentTarget,
              );
            }}
          >
            {t('presets.addPreset.label')}
          </Button>
        </Box>
      </VStack>
    </div>
  );
}
