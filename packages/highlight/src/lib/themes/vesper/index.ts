import {createTheme} from '../../core';
import {vesper, background, foreground} from './vesper';

export const vesperTheme = createTheme({
  id: 'vesper',
  editorTheme: vesper,
  properties: {
    darkMode: true,
    label: 'Vesper',
    author: {
      name: 'Rauno Freiberg',
      url: 'https://github.com/raunofreiberg/vesper',
    },
    previewBackground: 'linear-gradient(135deg, #FFC799 0%, #99FFE4 100%)',
    terminal: {
      main: background,
      text: foreground,
      accent: '#FFC799',
    },
  },
} as const);
