import {createTheme} from '../../core';
import {tanstackLight, background, foreground} from './tanstackLight';

export const tanstackLightTheme = createTheme({
  id: 'tanstackLight',
  editorTheme: tanstackLight,
  properties: {
    darkMode: false,
    label: 'TanStack Light',
    author: {name: 'TanStack', url: 'https://tanstack.com/highlight'},
    previewBackground: 'linear-gradient(135deg, #FDE68A 0%, #6EE7B7 100%)',
    terminal: {
      main: background,
      text: foreground,
      accent: '#A21CAF',
    },
  },
} as const);
