import {createTheme} from '../../core';
import {ayuMirage, background, foreground} from './ayuMirage';

export const ayuMirageTheme = createTheme({
  id: 'ayuMirage',
  editorTheme: ayuMirage,
  properties: {
    darkMode: true,
    label: 'Ayu Mirage',
    author: {
      name: 'Ike Kurghinyan',
      url: 'https://github.com/ayu-theme/vscode-ayu',
    },
    previewBackground: 'linear-gradient(135deg, #ffcc66 0%, #f29e74 100%)',
    terminal: {
      main: background,
      text: foreground,
      accent: '#ffcc66',
    },
  },
} as const);
