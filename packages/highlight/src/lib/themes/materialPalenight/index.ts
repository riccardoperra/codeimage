import {createTheme} from '../../core';
import {materialPalenight, palette} from './materialPalenight';

export const materialPalenightTheme = createTheme({
  id: 'materialPalenight',
  editorTheme: materialPalenight,
  properties: {
    darkMode: true,
    label: 'Material Palenight',
    author: {
      name: 'Mattia Astorino',
      url: 'https://github.com/material-theme/vsc-material-theme',
    },
    previewBackground: 'linear-gradient(135deg, #54D2EF 0%, #2AA6DA 100%)',
    terminal: {
      accent: '#c792ea',
      main: '#24293B',
      text: palette.gray,
    },
  },
} as const);
