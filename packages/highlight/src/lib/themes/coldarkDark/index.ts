import {createTheme} from '../../core';
import {coldarkDark, palette} from './coldark-dark';

export const coldarkDarkTheme = createTheme({
  id: 'coldarkDark',
  editorTheme: coldarkDark,
  properties: {
    darkMode: true,
    label: 'Coldark Dark',
    author: {
      name: 'Armand Philippot',
      url: 'https://github.com/ArmandPhilippot/coldark',
    },
    previewBackground:
      'linear-gradient(to left top, #162b46, #192c45, #1c2e45, #1e2f44, #213043)',
    terminal: {
      accent: '#e9ae7e',
      main: '#111b27',
      text: palette.white,
    },
  },
} as const);
