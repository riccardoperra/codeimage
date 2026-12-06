import {createTheme} from '../../core';
import {tanstackDark, background, foreground} from './tanstackDark';

export const tanstackDarkTheme = createTheme({
  id: 'tanstackDark',
  editorTheme: tanstackDark,
  properties: {
    darkMode: true,
    label: 'TanStack Dark',
    author: {name: 'TanStack', url: 'https://tanstack.com/highlight'},
    previewBackground: 'linear-gradient(135deg, #F0ABFC 0%, #67E8F9 100%)',
    terminal: {
      main: background,
      text: foreground,
      accent: '#F0ABFC',
    },
  },
} as const);
