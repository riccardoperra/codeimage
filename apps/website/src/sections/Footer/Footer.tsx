import {textStyleProps} from '@codeui/styles/text';
import {For} from 'solid-js';
import {Button} from '~/components/Button/Button';
import {ArrowDownIcon} from '~/components/Icon/icons';
import {footerCopy} from '~/content/copy';
import {
  betterCommentsForGitHubUrl,
  cliNpmUrl,
  codeUiDocsUrl,
  editorUrl,
  issuesUrl,
  releasesUrl,
  repositoryUrl,
  signInUrl,
} from '~/core/constants';
import {publicAsset} from '~/core/publicAsset';
import layout from '~/styles/layout.module.css';
import styles from './Footer.module.css';

const links = [
  {label: footerCopy.editor, href: editorUrl},
  {label: footerCopy.signIn, href: signInUrl},
  {label: footerCopy.cli, href: cliNpmUrl},
  {label: footerCopy.codeUi, href: codeUiDocsUrl},
  {label: footerCopy.github, href: repositoryUrl},
  {label: footerCopy.issues, href: issuesUrl},
  {label: footerCopy.releases, href: releasesUrl},
  {label: footerCopy.betterComments, href: betterCommentsForGitHubUrl},
];

export default function Footer() {
  return (
    <footer class={styles.footer}>
      <div class={`${layout.wrap} ${styles.inner}`}>
        <div class={styles.identity}>
          <p
            {...textStyleProps({size: 'sm', tone: 'hint', class: styles.owner})}
          >
            <img
              src={publicAsset('favicon.svg')}
              alt=""
              width="24"
              height="24"
            />
            {footerCopy.copyright}
          </p>
          <a href="#top" class={styles.back}>
            {footerCopy.backToTop}
            <ArrowDownIcon class={styles.arrow} />
          </a>
        </div>
        <nav aria-label={footerCopy.label}>
          <ul class={styles.links}>
            <For each={links}>
              {link => (
                <li>
                  <Button
                    href={link.href}
                    external
                    size="sm"
                    variant="secondary"
                    ghost
                  >
                    {link.label}
                  </Button>
                </li>
              )}
            </For>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
