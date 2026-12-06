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
    id: 'tanstackDark',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.tanstackDarkTheme),
  },
  {
    id: 'vsCodeDark2026',
    load: () =>
      import('@codeimage/highlight/themes').then(m => m.vsCodeDark2026Theme),
  },
  {
    id: 'catppuccinMocha',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.catppuccinMochaTheme),
  },
  {
    id: 'tokyoNight',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.tokyoNightTheme),
  },
  {
    id: 'vesper',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.vesperTheme),
  },
  {
    id: 'rosePine',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.rosePineTheme),
  },
  {
    id: 'githubDark',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.githubDarkTheme),
  },
  {
    id: 'kanagawa',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.kanagawaTheme),
  },
  {
    id: 'dracula',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.draculaTheme),
  },
  {
    id: 'oneDark',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.oneDarkTheme),
  },
  {
    id: 'nightOwlTheme',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.nightOwlTheme),
  },
  {
    id: 'gruvboxMaterialDark',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.gruvboxMaterialDarkTheme),
  },
  {
    id: 'nord',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.nordTheme),
  },
  {
    id: 'ayuMirage',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.ayuMirageTheme),
  },
  {
    id: 'poimandres',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.poimandresTheme),
  },
  {
    id: 'vitesseDark',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.vitesseDarkTheme),
  },
  {
    id: 'synthwave84',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.synthwave84Theme),
  },
  {
    id: 'aura',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.auraTheme),
  },
  {
    id: 'githubDarkDimmed',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.githubDarkDimmedTheme),
  },
  {
    id: 'panda',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.pandaTheme),
  },
  {
    id: 'moonlight',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.moonlightTheme),
  },
  {
    id: 'materialPalenight',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.materialPalenightTheme),
  },
  {
    id: 'materialOcean',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.materialOceanTheme),
  },
  {
    id: 'materialVolcano',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.materialVolcanoTheme),
  },
  {
    id: 'xCodeDark',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.xCodeDarkTheme),
  },
  {
    id: 'shadeOfPurple',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.shadeOfPurpleTheme),
  },
  {
    id: 'duotoneDark',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.duotoneDarkTheme),
  },
  {
    id: 'duotoneSea',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.duotoneSeaTheme),
  },
  {
    id: 'coldarkDark',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.coldarkDarkTheme),
  },
  {
    id: 'tanstackLight',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.tanstackLightTheme),
  },
  {
    id: 'vsCodeLight2026',
    load: () =>
      import('@codeimage/highlight/themes').then(m => m.vsCodeLight2026Theme),
  },
  {
    id: 'githubLight',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.githubLightTheme),
  },
  {
    id: 'catppuccinLatte',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.catppuccinLatteTheme),
  },
  {
    id: 'rosePineDawn',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.rosePineDawnTheme),
  },
  {
    id: 'tokyoNightLight',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.tokyoNightLightTheme),
  },
  {
    id: 'vitesseLight',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.vitesseLightTheme),
  },
  {
    id: 'ayuLight',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.ayuLightTheme),
  },
  {
    id: 'oneLight',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.lightTheme),
  },
  {
    id: 'xCodeLight',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.xCodeLightTheme),
  },
  {
    id: 'materialLightTheme',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.materialLightTheme),
  },
  {
    id: 'coldarkCold',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.coldarkColdTheme),
  },
  {
    id: 'vsCodeDarkTheme',
    // prettier-ignore
    load: () => import('@codeimage/highlight/themes').then(m => m.vsCodeDarkTheme),
  },
];
