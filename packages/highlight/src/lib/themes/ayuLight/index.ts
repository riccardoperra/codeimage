import {createTheme} from '../../core';
import {ayuLight, background, foreground} from './ayuLight';

export const ayuLightTheme = createTheme({
  id: 'ayuLight',
  editorTheme: ayuLight,
  properties: {
    darkMode: false,
    label: 'Ayu Light',
    author: {
      name: 'Ike Kurghinyan',
      url: 'https://github.com/ayu-theme/vscode-ayu',
    },
    previewBackground: 'linear-gradient(135deg, #f29718 0%, #55b4d4 100%)',
    terminal: {
      main: background,
      text: foreground,
      accent: '#f29718',
    },
  },
} as const);
