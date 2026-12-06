import {createTheme} from '../../core';
import {xCodeLight, palette} from './xCodeLight';

export const xCodeLightTheme = createTheme({
  id: 'xCodeLight',
  editorTheme: xCodeLight,
  properties: {
    darkMode: false,
    label: 'XCode Light',
    author: {name: 'Apple', url: 'https://developer.apple.com/xcode/'},
    previewBackground: `linear-gradient(to right bottom, #ffcc99, #f6bd83, #edad6e, #e49e59, #da8f44)`,
    terminal: {
      accent: '#c541ad',
      main: palette.foreground,
      text: palette.text,
    },
  },
} as const);
