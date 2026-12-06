import {createTheme} from '../../core';
import {rosePine, background, foreground} from './rosePine';

export const rosePineTheme = createTheme({
  id: 'rosePine',
  editorTheme: rosePine,
  properties: {
    darkMode: true,
    label: 'Rosé Pine',
    author: {name: 'Rosé Pine', url: 'https://github.com/rose-pine/vscode'},
    previewBackground: 'linear-gradient(135deg, #ebbcba 0%, #c4a7e7 100%)',
    terminal: {
      main: background,
      text: foreground,
      accent: '#ebbcba',
    },
  },
} as const);
