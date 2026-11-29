import {useI18n} from '@codeimage/locale';
import {Button} from '@codeui/solid';
import {getUmami} from '@core/constants/umami';
import {editorNotifications} from '@ui/notifications';
import type {AppLocaleEntries} from '../../i18n';
import * as styles from './ExportSuccessToast.css';

const storageKey = 'codeimage:github-star-prompt-shown';
const minimumBrowsingTime = 30_000;
const pageStartedAt = performance.now();
let promptScheduled = false;

export function recordSuccessfulExportForGitHubPrompt() {
  if (promptScheduled) return;
  try {
    if (localStorage.getItem(storageKey)) return;
  } catch {
    return;
  }

  const editorPath = location.pathname;
  promptScheduled = true;
  setTimeout(
    () => {
      promptScheduled = false;
      if (location.pathname !== editorPath) return;
      showGitHubStarPrompt();
    },
    Math.max(0, minimumBrowsingTime - (performance.now() - pageStartedAt)),
  );
}

function showGitHubStarPrompt() {
  try {
    if (localStorage.getItem(storageKey)) return;
    localStorage.setItem(storageKey, 'true');
  } catch {
    return;
  }

  editorNotifications.show({
    duration: 12000,
    description: toast => {
      const [t] = useI18n<AppLocaleEntries>();
      return (
        <div class={styles.content}>
          <span>{t('editor.githubStarPrompt')}</span>
          <Button
            size="xs"
            variant="tertiary"
            ghost
            class={styles.action}
            onClick={() => {
              window.open(
                'https://github.com/riccardoperra/codeimage',
                '_blank',
                'noopener,noreferrer',
              );
              toast.dismiss();
              getUmami().track('github-star-prompt-clicked');
            }}
          >
            {t('editor.githubStarAction')}
          </Button>
        </div>
      );
    },
  });
  getUmami().track('github-star-prompt-shown');
}
