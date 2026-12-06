import {createTheme} from '../../core';
import {tokyoNightLight, background, foreground} from './tokyoNightLight';

export const tokyoNightLightTheme = createTheme({
  id: 'tokyoNightLight',
  editorTheme: tokyoNightLight,
  properties: {
    darkMode: false,
    label: 'Tokyo Night Light',
    author: {
      name: 'Enkia',
      url: 'https://github.com/tokyo-night/tokyo-night-vscode-theme',
    },
    previewBackground: 'linear-gradient(135deg, #7aa2f7 0%, #9ece6a 100%)',
    terminal: {
      main: background,
      text: foreground,
      accent: '#2959aa',
    },
  },
} as const);
