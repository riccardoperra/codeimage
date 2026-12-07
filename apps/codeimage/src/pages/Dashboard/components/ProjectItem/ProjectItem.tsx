import type * as ApiTypes from '@codeimage/api/api-types';
import type {LanguageDefinition} from '@codeimage/config';
import {SUPPORTED_LANGUAGES} from '@codeimage/config';
import {useI18n} from '@codeimage/locale';
import {getUiStore} from '@codeimage/store/ui';
import {backgroundColorVar, Box, HStack, Text} from '@codeimage/ui';
import {editorNotifications, notifications} from '@ui/notifications';
import {createHighlight} from '@core/directives/highlight';
import {formatDistanceToNow} from '@core/helpers/date';
import {createControlledDialog} from '@core/hooks/createControlledDialog';
import {useNavigate} from '@solidjs/router';
import {ConfirmDialog} from '@ui/ConfirmDialog/ConfirmDialog';
import {RenameContentDialog} from '@ui/ConfirmDialog/RenameContentDialog';
import {assignInlineVars} from '@vanilla-extract/dynamic';
import type {VoidProps} from 'solid-js';
import {For, Show} from 'solid-js';
import type {AppLocaleEntries} from '../../../../i18n';
import {getDashboardState} from '../../dashboard.state';
import {ProjectActionsMenu} from './ProjectActionsMenu';
import * as styles from './ProjectItem.css';

interface ProjectItemProps {
  item: ApiTypes.GetProjectByIdApi['response'];
}

export function ProjectItem(props: VoidProps<ProjectItemProps>) {
  const dashboard = getDashboardState();
  const uiStore = getUiStore();
  const locale = () => uiStore.get.locale;
  const openDialog = createControlledDialog();
  const highlightName = createHighlight(dashboard.search, () => props.item.name);
  const navigate = useNavigate();
  const [t] = useI18n<AppLocaleEntries>();

  const date = () => {
    return formatDistanceToNow(locale(), props.item.createdAt as string);
  };

  const lastUpdateDate = () => {
    return formatDistanceToNow(locale(), props.item.updatedAt as string);
  };

  const languages = (): LanguageDefinition[] => {
    return props.item.editorTabs.reduce<LanguageDefinition[]>(
      (acc, editorTab) => {
        const language = SUPPORTED_LANGUAGES.find(tab =>
          tab.icons.find(icon => icon.matcher.test(editorTab.tabName ?? '')),
        );

        return language && !acc.find(({id}) => language.id === id)
          ? [...acc, language]
          : acc;
      },
      [],
    );
  };

  async function clone() {
    try {
      const result = await dashboard.cloneProject(props.item);
      if (!result) throw new Error('Error');
      editorNotifications.show({
        tone: 'success',
        description: t('dashboard.projectCloneSuccess', {
          name: props.item.name,
        }),
        theme: 'page',
        duration: 2000,
      });
      navigate(`/${result.id}`);
    } catch {
      notifications.show({
        tone: 'danger',
        description: t('dashboard.errorCreatingProject'),
        theme: 'page',
      });
    }
  }

  async function deleteConfirm() {
    const oldData = dashboard.data.latest ?? [];
    try {
      await dashboard?.deleteProject(props.item.id);
      editorNotifications.show({
        tone: 'success',
        description: t('dashboard.projectDeleteSuccess', {
          name: props.item.name,
        }),
        theme: 'page',
        duration: 2000,
      });
    } catch {
      notifications.show({
        tone: 'danger',
        description: t('dashboard.projectDeleteError'),
        theme: 'page',
      });
      dashboard.mutateData(oldData);
    }
  }

  function onRename(opener: HTMLElement | undefined) {
    openDialog(
      RenameContentDialog,
      {
        title: t('dashboard.renameProject.confirmTitle'),
        message: t('dashboard.renameProject.confirmMessage'),
        initialValue: props.item.name,
        onConfirm: async name => {
          await dashboard.updateSnippetName(
            props.item.id,
            props.item.name,
            name,
          );
        },
      },
      opener,
    );
  }

  function onDelete(opener: HTMLElement | undefined) {
    openDialog(
      ConfirmDialog,
      {
        title: t('dashboard.deleteProject.confirmTitle'),
        message: t('dashboard.deleteProject.confirmMessage'),
        onConfirm: deleteConfirm,
      },
      opener,
    );
  }

  return (
    <li class={styles.item}>
      <a class={styles.itemLink} href={`/${props.item.id}`} />
      <div class={styles.itemTitle}>
        <Text size={'lg'} as={'div'}>
          <span ref={highlightName}>{props.item.name}</span>
        </Text>

        <div>
          <ProjectActionsMenu
            renameLabel={t('dashboard.renameProject.dropdownLabel')}
            duplicateLabel={t('dashboard.cloneProject.dropdownLabel')}
            deleteLabel={t('dashboard.deleteProject.dropdownLabel')}
            onRename={onRename}
            onDuplicate={clone}
            onDelete={onDelete}
          />
        </div>
      </div>

      <div class={styles.projectLanguages}>
        <For each={languages()}>
          {language => {
            return (
              <Show when={language}>
                <HStack spacing={'2'}>
                  <div
                    class={styles.languageBadge}
                    style={assignInlineVars({
                      [backgroundColorVar]: language.color,
                    })}
                  />
                  <Text size={'xs'}>{language.label}</Text>
                </HStack>
              </Show>
            );
          }}
        </For>
      </div>

      <div class={styles.projectInfo}>
        <Text size={'xs'}>
          {t('dashboard.created')} {date()}
        </Text>
        <Box as={'span'} marginX={2} display={'inlineBlock'}>
          /
        </Box>
        <Text size={'xs'}>
          {t('dashboard.updated')} {lastUpdateDate()}
        </Text>
      </div>
    </li>
  );
}
