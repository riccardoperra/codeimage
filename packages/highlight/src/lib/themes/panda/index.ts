import {createTheme} from '../../core';
import {panda, palette} from './panda';

export const pandaTheme = createTheme({
  id: 'panda',
  editorTheme: panda,
  properties: {
    darkMode: true,
    label: 'Panda',
    author: {
      name: 'Siamak Mokhtari',
      url: 'https://github.com/tinkertrain/panda-syntax-vscode',
    },
    previewBackground: `#1a1a1a`,
    terminal: {
      accent: '#FFB86C',
      main: palette.background,
      text: palette.text,
    },
  },
} as const);
