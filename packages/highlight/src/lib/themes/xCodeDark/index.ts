import {createTheme} from '../../core';
import {palette, xCodeDark} from './xCodeDark';

export const xCodeDarkTheme = createTheme({
  id: 'xCodeDark',
  editorTheme: xCodeDark,
  properties: {
    darkMode: true,
    label: 'XCode Dark',
    author: {name: 'Apple', url: 'https://developer.apple.com/xcode/'},
    previewBackground: `linear-gradient(to top, #a18cd1 0%, #fbc2eb 100%)`,
    terminal: {
      accent: '#FF79B2',
      main: palette.foreground,
      text: palette.text,
    },
  },
} as const);
