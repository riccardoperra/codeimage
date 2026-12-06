import {createTheme} from '../../core';
import {vitesseDark, palette} from './vitesseDark';

export const vitesseDarkTheme = createTheme({
  id: 'vitesseDark',
  editorTheme: vitesseDark,
  properties: {
    darkMode: true,
    label: 'Vitesse Dark',
    author: {
      name: 'Anthony Fu',
      url: 'https://github.com/antfu/vscode-theme-vitesse',
    },
    previewBackground: `linear-gradient(0deg, #6394bf, #a1b567)`,
    terminal: {
      accent: '#4d9375',
      main: palette.foreground,
      text: palette.string,
    },
  },
} as const);
