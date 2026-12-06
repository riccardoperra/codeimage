import type {CustomTheme} from '@codeimage/highlight';

export interface ThemeRegistryEntry {
  id: string;
  load: () => Promise<CustomTheme>;
}

export const THEME_REGISTRY: ReadonlyArray<ThemeRegistryEntry> = [
  {
    id: 'fleetDark',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.fleetDarkTheme),
  },
  {
    id: 'vsCodeDarkTheme',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.vsCodeDarkTheme),
  },
  {
    id: 'vsCodeDark2026',
    load: () =>
      import('@codeimage/highlight/themes').then(m => m.vsCodeDark2026Theme),
  },
  {
    id: 'vsCodeLight2026',
    load: () =>
      import('@codeimage/highlight/themes').then(m => m.vsCodeLight2026Theme),
  },
  {
    id: 'xCodeDark',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.xCodeDarkTheme),
  },
  {
    id: 'nightOwlTheme',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.nightOwlTheme),
  },
  {
    id: 'githubDark',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.githubDarkTheme),
  },
  {
    id: 'githubDarkDimmed',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.githubDarkDimmedTheme),
  },
  {
    id: 'dracula',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.draculaTheme),
  },
  {
    id: 'xCodeLight',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.xCodeLightTheme),
  },
  {
    id: 'materialOcean',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.materialOceanTheme),
  },
  {
    id: 'synthwave84',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.synthwave84Theme),
  },
  {
    id: 'poimandres',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.poimandresTheme),
  },
  {
    id: 'materialVolcano',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.materialVolcanoTheme),
  },
  {
    id: 'oneDark',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.oneDarkTheme),
  },
  {
    id: 'panda',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.pandaTheme),
  },
  {
    id: 'aura',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.auraTheme),
  },
  {
    id: 'oneLight',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.lightTheme),
  },
  {
    id: 'materialPalenight',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.materialPalenightTheme),
  },
  {
    id: 'githubLight',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.githubLightTheme),
  },
  {
    id: 'moonlight',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.moonlightTheme),
  },
  {
    id: 'vitesseDark',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.vitesseDarkTheme),
  },
  {
    id: 'duotoneSea',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.duotoneSeaTheme),
  },
  {
    id: 'duotoneDark',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.duotoneDarkTheme),
  },
  {
    id: 'shadeOfPurple',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.shadeOfPurpleTheme),
  },
  {
    id: 'coldarkCold',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.coldarkColdTheme),
  },
  {
    id: 'coldarkDark',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.coldarkDarkTheme),
  },
  {
    id: 'materialLightTheme',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.materialLightTheme),
  },
  {
    id: 'vesper',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.vesperTheme),
  },
  {
    id: 'terracottaDark',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.terracottaDarkTheme),
  },
  {
    id: 'terracottaLight',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.terracottaLightTheme),
  },
];
