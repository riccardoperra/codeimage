import {createSignal, onCleanup, onMount} from 'solid-js';
import {Button} from '~/components/Button/Button';
import {MoonIcon, SunIcon} from '~/components/Icon/icons';
import {navCopy} from '~/content/copy';
import {
  chooseColorScheme,
  type ColorScheme,
  effectiveColorScheme,
  hasChosenColorScheme,
  paintThemeColor,
  systemColorScheme,
} from '~/core/colorScheme';
import styles from './Nav.module.css';

const opposite: Readonly<Record<ColorScheme, ColorScheme>> = {
  light: 'dark',
  dark: 'light',
};

export function ThemeToggle() {
  const [scheme, setScheme] = createSignal<ColorScheme>();

  onMount(() => {
    setScheme(effectiveColorScheme());
    if (hasChosenColorScheme()) paintThemeColor(effectiveColorScheme());
    const media = matchMedia('(prefers-color-scheme: dark)');
    const follow = () => {
      if (!hasChosenColorScheme()) setScheme(systemColorScheme());
    };
    media.addEventListener('change', follow);
    onCleanup(() => media.removeEventListener('change', follow));
  });

  const label = () => {
    const current = scheme();
    return current ? navCopy.switchTo[opposite[current]] : navCopy.switchTheme;
  };

  const toggle = () => {
    const next = opposite[scheme() ?? effectiveColorScheme()];
    chooseColorScheme(next);
    setScheme(next);
  };

  return (
    <Button
      icon
      ghost
      size="sm"
      variant="secondary"
      aria-label={label()}
      onClick={toggle}
    >
      <SunIcon class={styles.sun} />
      <MoonIcon class={styles.moon} />
    </Button>
  );
}
