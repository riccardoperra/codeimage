import {iconButtonStyleProps} from '@codeui/styles/iconbutton';
import {For} from 'solid-js';
import {Button} from '~/components/Button/Button';
import {MenuIcon} from '~/components/Icon/icons';
import {Logo} from '~/components/Logo/Logo';
import {navCopy} from '~/content/copy';
import {editorUrl, repositoryUrl} from '~/core/constants';
import layout from '~/styles/layout.module.css';
import styles from './Nav.module.css';
import {ThemeToggle} from './ThemeToggle';

function Links(props: {class: string; onSelect?: () => void}) {
  return (
    <ul class={props.class}>
      <For each={navCopy.links}>
        {link => (
          <li>
            <Button
              href={link.href}
              onClick={props.onSelect}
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
          onClick={props.onSelect}
          external
          size="sm"
          variant="secondary"
          ghost
        >
          {navCopy.githubLink}
        </Button>
      </li>
    </ul>
  );
}

export function Nav() {
  let panel: HTMLDivElement | undefined;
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
            <Links class={styles.links} />
            <button
              type="button"
              {...iconButtonStyleProps({
                ghost: true,
                size: 'sm',
                variant: 'secondary',
                class: styles.menu,
              })}
              aria-label={navCopy.menu}
              popovertarget="site-links"
            >
              <MenuIcon />
            </button>
            <div
              id="site-links"
              ref={panel}
              popover="auto"
              class={styles.panel}
            >
              <Links
                class={styles.mobileLinks}
                onSelect={() => panel?.hidePopover()}
              />
            </div>
          </nav>
          <ThemeToggle />
          <Button href={editorUrl} external size="sm" variant="primary">
            <span class={styles.full}>{navCopy.openEditor}</span>
            <span class={styles.short}>{navCopy.editor}</span>
          </Button>
        </div>
      </header>
    </>
  );
}
