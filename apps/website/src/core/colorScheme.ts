export type ColorScheme = 'light' | 'dark';

export const colorSchemeStorageKey = 'codeimage:landing-color-scheme';

export const themeColors: Readonly<Record<ColorScheme, string>> = {
  light: '#f1f1f1',
  dark: '#111111',
};

function isColorScheme(value: unknown): value is ColorScheme {
  return value === 'light' || value === 'dark';
}

function applyStoredColorScheme(
  key: string,
  colors: Readonly<Record<ColorScheme, string>>,
) {
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(key);
  } catch {
    return;
  }
  if (stored !== 'light' && stored !== 'dark') return;
  const scheme = stored;
  document.documentElement.dataset.cuiTheme = scheme;
  document.addEventListener('DOMContentLoaded', () => {
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
      meta.setAttribute('content', colors[scheme]);
    }
  });
}

export const colorSchemeScript = `(${applyStoredColorScheme.toString()})(${JSON.stringify(colorSchemeStorageKey)},${JSON.stringify(themeColors)})`;

export function systemColorScheme(): ColorScheme {
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function effectiveColorScheme(): ColorScheme {
  const chosen = document.documentElement.dataset.cuiTheme;
  return isColorScheme(chosen) ? chosen : systemColorScheme();
}

export function hasChosenColorScheme() {
  return isColorScheme(document.documentElement.dataset.cuiTheme);
}

export function paintThemeColor(scheme: ColorScheme) {
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
    meta.setAttribute('content', themeColors[scheme]);
  }
}

export function chooseColorScheme(scheme: ColorScheme) {
  document.documentElement.dataset.cuiTheme = scheme;
  paintThemeColor(scheme);
  try {
    localStorage.setItem(colorSchemeStorageKey, scheme);
  } catch {
    return;
  }
}
