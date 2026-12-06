import {createTheme} from '../../core';
import {poimandres, palette} from './poimandres';

export const poimandresTheme = createTheme({
  id: 'poimandres',
  editorTheme: poimandres,
  properties: {
    darkMode: true,
    label: 'Poimandres',
    author: {
      name: 'Paul Henschel',
      url: 'https://github.com/drcmda/poimandres-theme',
    },
    previewBackground:
      'linear-gradient(140deg, rgb(165, 142, 251), rgb(65, 206, 189))',
    terminal: {
      accent: '#5DE4c7',
      main: palette.bg,
      text: palette.darkerGray,
    },
  },
} as const);
