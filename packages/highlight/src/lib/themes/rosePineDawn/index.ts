import {createTheme} from '../../core';
import {rosePineDawn, background, foreground} from './rosePineDawn';

export const rosePineDawnTheme = createTheme({
  id: 'rosePineDawn',
  editorTheme: rosePineDawn,
  properties: {
    darkMode: false,
    label: 'Rosé Pine Dawn',
    author: {name: 'Rosé Pine', url: 'https://github.com/rose-pine/vscode'},
    previewBackground: 'linear-gradient(135deg, #f6c177 0%, #d7827e 100%)',
    terminal: {
      main: background,
      text: foreground,
      accent: '#d7827e',
    },
  },
} as const);
