import {createTheme} from '../../core';
import {kanagawa, background, foreground} from './kanagawa';

export const kanagawaTheme = createTheme({
  id: 'kanagawa',
  editorTheme: kanagawa,
  properties: {
    darkMode: true,
    label: 'Kanagawa',
    author: {
      name: 'Tommaso Laurenzi',
      url: 'https://github.com/rebelot/kanagawa.nvim',
    },
    previewBackground: 'linear-gradient(135deg, #7E9CD8 0%, #957FB8 100%)',
    terminal: {
      main: background,
      text: foreground,
      accent: '#957FB8',
    },
  },
} as const);
