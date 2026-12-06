import {createTheme} from '../../core';
import {tokyoNight, background, foreground} from './tokyoNight';

export const tokyoNightTheme = createTheme({
  id: 'tokyoNight',
  editorTheme: tokyoNight,
  properties: {
    darkMode: true,
    label: 'Tokyo Night',
    author: {
      name: 'Enkia',
      url: 'https://github.com/tokyo-night/tokyo-night-vscode-theme',
    },
    previewBackground: 'linear-gradient(135deg, #7aa2f7 0%, #bb9af7 100%)',
    terminal: {
      main: background,
      text: foreground,
      accent: '#3d59a1',
    },
  },
} as const);
