import {createTheme} from '../../core';
import {shadeOfPurple, palette} from './shadeOfPurple';

export const shadeOfPurpleTheme = createTheme({
  id: 'shadeOfPurple',
  editorTheme: shadeOfPurple,
  properties: {
    darkMode: true,
    label: 'Shades Of Purple',
    author: {
      name: 'Ahmad Awais',
      url: 'https://github.com/ahmadawais/shades-of-purple-vscode',
    },
    previewBackground: `#8663ed`,
    terminal: {
      accent: '#FF9D00',
      main: palette.foreground,
      text: palette.text,
    },
  },
} as const);
