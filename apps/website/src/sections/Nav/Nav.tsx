import {For} from 'solid-js';
import {Button} from '~/components/Button/Button';
import {GitHubIcon} from '~/components/Icon/icons';
import {Logo} from '~/components/Logo/Logo';
import {navCopy} from '~/content/copy';
import {editorUrl, repositoryUrl} from '~/core/constants';
import layout from '~/styles/layout.module.css';
import styles from './Nav.module.css';
import {ThemeToggle} from './ThemeToggle';

export function Nav() {
  return (
    <>
      <Button href="#main" size="sm" variant="primary" class={styles.skip}>
        {navCopy.skip}
      </Button>
      <header class={styles.nav}>
        <div class={`${layout.wrap} ${styles.inner}`}>
          <a class={styles.brand} href="#top" aria-label={navCopy.home}>
            <Logo label={navCopy.home} />
          </a>
          <nav aria-label={navCopy.label}>
            <ul class={styles.links}>
              <For each={navCopy.links}>
                {link => (
                  <li>
                    <Button
                      href={link.href}
                      size="sm"
                      variant="secondary"
                      ghost
                    >
                      {link.label}
                    </Button>
                  </li>
                )}
              </For>
              <li>
                <Button
                  href={repositoryUrl}
                  external
                  size="sm"
                  variant="secondary"
                  ghost
                >
                  {navCopy.githubLink}
                </Button>
              </li>
            </ul>
          </nav>
          <Button
            icon
            href={repositoryUrl}
            external
            size="sm"
            variant="secondary"
            ghost
            class={styles.github}
            aria-label={navCopy.github}
          >
            <GitHubIcon />
          </Button>
          <ThemeToggle />
          <Button href={editorUrl} external size="sm" variant="primary">
            {navCopy.openEditor}
          </Button>
        </div>
      </header>
    </>
  );
}
