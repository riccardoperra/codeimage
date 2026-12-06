import {createTheme} from '../../core';
import {terracottaDark, background, foreground} from './terracottaDark';

export const terracottaDarkTheme = createTheme({
  id: 'terracottaDark',
  editorTheme: terracottaDark,
  properties: {
    darkMode: true,
    label: 'Terracotta Dark',
    previewBackground: 'linear-gradient(135deg, #E06E49 0%, #F4D648 100%)',
    terminal: {
      main: background,
      text: foreground,
      accent: '#E06E49',
    },
  },
} as const);
