import {createTheme} from '../../core';
import {catppuccinMocha, background, foreground} from './catppuccinMocha';

export const catppuccinMochaTheme = createTheme({
  id: 'catppuccinMocha',
  editorTheme: catppuccinMocha,
  properties: {
    darkMode: true,
    label: 'Catppuccin Mocha',
    author: {
      name: 'Catppuccin',
      url: 'https://github.com/catppuccin/catppuccin',
    },
    previewBackground: 'linear-gradient(135deg, #cba6f7 0%, #89b4fa 100%)',
    terminal: {
      main: background,
      text: foreground,
      accent: '#cba6f7',
    },
  },
} as const);
