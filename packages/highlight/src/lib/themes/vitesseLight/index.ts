import {createTheme} from '../../core';
import {vitesseLight, background, foreground} from './vitesseLight';

export const vitesseLightTheme = createTheme({
  id: 'vitesseLight',
  editorTheme: vitesseLight,
  properties: {
    darkMode: false,
    label: 'Vitesse Light',
    author: {
      name: 'Anthony Fu',
      url: 'https://github.com/antfu/vscode-theme-vitesse',
    },
    previewBackground: 'linear-gradient(135deg, #59873a 0%, #2e8f82 100%)',
    terminal: {
      main: background,
      text: foreground,
      accent: '#1c6b48',
    },
  },
} as const);
