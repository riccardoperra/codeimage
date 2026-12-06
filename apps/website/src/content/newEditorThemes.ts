import type {EditorTheme, EditorThemeId} from './editorThemeTypes';

type NewThemeId = 'vesper' | 'tanstackDark' | 'tanstackLight';

export const newEditorThemeIds: readonly EditorThemeId[] = [
  'vesper',
  'tanstackDark',
  'tanstackLight',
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
  tanstackDark: {
    id: 'tanstackDark',
    name: 'TanStack Dark',
    scheme: 'dark',
    background: '#0D1015',
    foreground: '#D4D4D8',
    accent: '#F0ABFC',
    frame: 'linear-gradient(135deg, #F0ABFC 0%, #67E8F9 100%)',
    syntax: {
      keyword: '#F0ABFC',
      string: '#6EE7B7',
      number: '#FDE68A',
      function: '#67E8F9',
      type: '#67E8F9',
      tag: '#7DD3FC',
      attribute: '#FDE68A',
      property: '#D4D4D8',
      comment: '#71717A',
      punctuation: '#D4D4D8',
      plain: '#D4D4D8',
    },
  },
  tanstackLight: {
    id: 'tanstackLight',
    name: 'TanStack Light',
    scheme: 'light',
    background: '#FFF8E8',
    foreground: '#27272A',
    accent: '#A21CAF',
    frame: 'linear-gradient(135deg, #FDE68A 0%, #6EE7B7 100%)',
    syntax: {
      keyword: '#A21CAF',
      string: '#047857',
      number: '#92400E',
      function: '#0E7490',
      type: '#0E7490',
      tag: '#1D4ED8',
      attribute: '#92400E',
      property: '#27272A',
      comment: '#71717A',
      punctuation: '#27272A',
      plain: '#27272A',
    },
  },
};
