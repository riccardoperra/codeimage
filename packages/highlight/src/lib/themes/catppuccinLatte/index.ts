import {createTheme} from '../../core';
import {catppuccinLatte, background, foreground} from './catppuccinLatte';

export const catppuccinLatteTheme = createTheme({
  id: 'catppuccinLatte',
  editorTheme: catppuccinLatte,
  properties: {
    darkMode: false,
    label: 'Catppuccin Latte',
    author: {
      name: 'Catppuccin',
      url: 'https://github.com/catppuccin/catppuccin',
    },
    previewBackground: 'linear-gradient(135deg, #ea76cb 0%, #7287fd 100%)',
    terminal: {
      main: background,
      text: foreground,
      accent: '#8839ef',
    },
  },
} as const);
