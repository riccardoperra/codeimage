import {createTheme} from '../../core';
import {nord, background, foreground} from './nord';

export const nordTheme = createTheme({
  id: 'nord',
  editorTheme: nord,
  properties: {
    darkMode: true,
    label: 'Nord',
    author: {
      name: 'Sven Greb',
      url: 'https://github.com/nordtheme/visual-studio-code',
    },
    previewBackground: 'linear-gradient(135deg, #88C0D0 0%, #5E81AC 100%)',
    terminal: {
      main: background,
      text: foreground,
      accent: '#88c0d0',
    },
  },
} as const);
