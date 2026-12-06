import {createTheme} from '../../core';
import {materialLight} from './material-light';

export const materialLightTheme = createTheme({
  id: 'materialLightTheme',
  editorTheme: materialLight,
  properties: {
    darkMode: false,
    label: 'Material Light',
    author: {
      name: 'Mattia Astorino',
      url: 'https://github.com/material-theme/vsc-material-theme',
    },
    previewBackground: 'linear-gradient(135deg, #54D2EF 0%, #2AA6DA 100%)',
    terminal: {
      accent: '#7c4dff',
      main: '#ffffff',
      text: '#90a4ae',
      tabs: {
        inactiveTabBackground: '#e5e5e5',
        textColor: '#000',
      },
    },
  },
} as const);
