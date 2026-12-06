import {createTheme} from '../../core';
import {terracottaLight, background, foreground} from './terracottaLight';

export const terracottaLightTheme = createTheme({
  id: 'terracottaLight',
  editorTheme: terracottaLight,
  properties: {
    darkMode: false,
    label: 'Terracotta Light',
    previewBackground: 'linear-gradient(135deg, #61ADBF 0%, #69BC75 100%)',
    terminal: {
      main: background,
      text: foreground,
      accent: '#D3481B',
    },
  },
} as const);
