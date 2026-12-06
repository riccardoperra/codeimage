import type {EditorTheme, EditorThemeId} from './editorThemeTypes';

type NewThemeId = 'vesper' | 'terracottaDark' | 'terracottaLight';

export const newEditorThemeIds: readonly EditorThemeId[] = [
  'vesper',
  'terracottaDark',
  'terracottaLight',
];

export const newEditorThemes: Readonly<Record<NewThemeId, EditorTheme>> = {
  vesper: {
    id: 'vesper',
    name: 'Vesper',
    scheme: 'dark',
    background: '#101010',
    foreground: '#FFFFFF',
    accent: '#FFC799',
    frame: 'linear-gradient(135deg, #FFC799 0%, #99FFE4 100%)',
    syntax: {
      keyword: '#A0A0A0',
      string: '#99FFE4',
      number: '#FFC799',
      function: '#FFC799',
      type: '#FFC799',
      tag: '#FFC799',
      attribute: '#A0A0A0',
      property: '#FFFFFF',
      comment: '#8B8B8B94',
      punctuation: '#A0A0A0',
      plain: '#FFFFFF',
    },
  },
  terracottaDark: {
    id: 'terracottaDark',
    name: 'Terracotta Dark',
    scheme: 'dark',
    background: '#111111',
    foreground: '#EEEBD4',
    accent: '#E06E49',
    frame: 'linear-gradient(135deg, #E06E49 0%, #F4D648 100%)',
    syntax: {
      keyword: '#E06E49',
      string: '#69BC75',
      number: '#C56DCF',
      function: '#61ADBF',
      type: '#F4D648',
      tag: '#E06E49',
      attribute: '#F4D648',
      property: '#CEC8B2',
      comment: '#756C5B',
      punctuation: '#AEA691',
      plain: '#EEEBD4',
    },
  },
  terracottaLight: {
    id: 'terracottaLight',
    name: 'Terracotta Light',
    scheme: 'light',
    background: '#EEEBD4',
    foreground: '#111111',
    accent: '#D3481B',
    frame: 'linear-gradient(135deg, #61ADBF 0%, #69BC75 100%)',
    syntax: {
      keyword: '#D3481B',
      string: '#1D4226',
      number: '#B64CC7',
      function: '#003E53',
      type: '#624A00',
      tag: '#D3481B',
      attribute: '#624A00',
      property: '#3E3529',
      comment: '#756C5B',
      punctuation: '#5A5042',
      plain: '#111111',
    },
  },
};
