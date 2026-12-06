import {createTheme} from '../../core';
import {
  gruvboxMaterialDark,
  background,
  foreground,
} from './gruvboxMaterialDark';

export const gruvboxMaterialDarkTheme = createTheme({
  id: 'gruvboxMaterialDark',
  editorTheme: gruvboxMaterialDark,
  properties: {
    darkMode: true,
    label: 'Gruvbox Material Dark',
    author: {
      name: 'sainnhe',
      url: 'https://github.com/sainnhe/gruvbox-material-vscode',
    },
    previewBackground: 'linear-gradient(135deg, #d8a657 0%, #ea6962 100%)',
    terminal: {
      main: background,
      text: foreground,
      accent: '#a9b665',
    },
  },
} as const);
