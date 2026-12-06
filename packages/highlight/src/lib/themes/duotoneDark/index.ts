import {createTheme} from '../../core';
import {duotoneDark, palette} from './duotoneDark';

export const duotoneDarkTheme = createTheme({
  id: 'duotoneDark',
  editorTheme: duotoneDark,
  properties: {
    darkMode: true,
    label: 'Duotone Dark',
    author: {
      name: 'Simurai',
      url: 'https://simurai.com/projects/2016/01/01/duotone-themes',
    },
    previewBackground: palette.salmon,
    terminal: {
      accent: '#ffcc99',
      main: '#2D2B38',
      text: palette.white,
    },
  },
} as const);
