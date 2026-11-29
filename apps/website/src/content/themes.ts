import type {TokenKind} from './code';

export type EditorThemeId =
  | 'dracula'
  | 'fleetDark'
  | 'githubLight'
  | 'materialOcean'
  | 'nightOwlTheme'
  | 'poimandres'
  | 'synthwave84'
  | 'vsCodeDark2026'
  | 'vsCodeLight2026'
  | 'xCodeLight';

export type EditorTheme = {
  readonly id: EditorThemeId;
  readonly name: string;
  readonly scheme: 'dark' | 'light';
  readonly background: string;
  readonly foreground: string;
  readonly accent: string;
  readonly frame: string;
  readonly syntax: Readonly<Record<TokenKind, string>>;
};

export const editorThemes: Readonly<Record<EditorThemeId, EditorTheme>> = {
  dracula: {
    id: 'dracula',
    name: 'Dracula',
    scheme: 'dark',
    background: '#282a36',
    foreground: '#f8f8f2',
    accent: '#FF79C6',
    frame:
      'linear-gradient(135deg, rgba(171,73,222,1) 0%,rgba(73,84,222,1) 100%)',
    syntax: {
      keyword: '#FF79C6',
      string: '#f1fa8c',
      number: '#BD93F9',
      function: '#50FA7B',
      type: '#8BE9FD',
      tag: '#50FA7B',
      attribute: '#8BE9FD',
      property: '#66d9ef',
      comment: '#BD93F9',
      punctuation: '#8BE9FD',
      plain: '#f8f8f2',
    },
  },
  fleetDark: {
    id: 'fleetDark',
    name: 'Fleet Dark',
    scheme: 'dark',
    background: '#181818',
    foreground: '#d1d1d1',
    accent: '#82d2ce',
    frame:
      'linear-gradient(152deg, rgb(87% 61% 43%) 0%, rgb(49% 14% 95%) 100%)',
    syntax: {
      keyword: '#82d2ce',
      string: '#E394DC',
      number: '#EBC88D',
      function: '#EBC88D',
      type: '#82d2ce',
      tag: '#87c3ff',
      attribute: '#AF9CFF',
      property: '#AF9CFF',
      comment: '#898989',
      punctuation: '#d1d1d1',
      plain: '#d1d1d1',
    },
  },
  githubLight: {
    id: 'githubLight',
    name: 'GitHub Light',
    scheme: 'light',
    background: '#ffffff',
    foreground: '#1F2328',
    accent: '#cf222e',
    frame:
      'linear-gradient(-45deg, rgba(73,84,222,1) 0%,rgba(73,221,216,1) 100%)',
    syntax: {
      keyword: '#cf222e',
      string: '#0a3069',
      number: '#0a3069',
      function: '#6639ba',
      type: '#0550ae',
      tag: '#116329',
      attribute: '#0550ae',
      property: '#0a3069',
      comment: '#57606a',
      punctuation: '#bf8700',
      plain: '#1F2328',
    },
  },
  materialOcean: {
    id: 'materialOcean',
    name: 'Material Ocean',
    scheme: 'dark',
    background: '#212d33',
    foreground: '#ffffff',
    accent: '#C792EA',
    frame:
      'linear-gradient(to right bottom, #2be7b5, #1edea2, #16d58f, #13cb7c, #16c268, #0db866, #04ae64, #00a462, #00976c, #008971, #007b72, #006d6d)',
    syntax: {
      keyword: '#C792EA',
      string: '#C3E88D',
      number: '#F78C6C',
      function: '#82AAFF',
      type: '#f07178',
      tag: '#C3E88D',
      attribute: '#C792EA',
      property: '#82AAFF',
      comment: '#546E7A',
      punctuation: '#89DDFF',
      plain: '#ffffff',
    },
  },
  nightOwlTheme: {
    id: 'nightOwlTheme',
    name: 'Night Owl',
    scheme: 'dark',
    background: '#041c31',
    foreground: '#D0D8E5',
    accent: '#c792ea',
    frame:
      'linear-gradient(140deg, rgb(9, 171, 241), rgb(5, 105, 148), rgb(4, 84, 118), rgb(6, 119, 167))',
    syntax: {
      keyword: '#c792ea',
      string: '#ffcb8b',
      number: '#F78C6C',
      function: '#82AAFF',
      type: '#c5e478',
      tag: '#caece6',
      attribute: '#D0D8E5',
      property: '#82AAFF',
      comment: '#637777',
      punctuation: '#5f7e97',
      plain: '#D0D8E5',
    },
  },
  poimandres: {
    id: 'poimandres',
    name: 'Poimandres',
    scheme: 'dark',
    background: '#1b1e28',
    foreground: '#e4f0fb',
    accent: '#5DE4c7',
    frame: 'linear-gradient(140deg, rgb(165, 142, 251), rgb(65, 206, 189))',
    syntax: {
      keyword: '#5DE4c7',
      string: '#5DE4c7',
      number: '#5DE4c7',
      function: '#c0cad5',
      type: '#767c9d',
      tag: '#5DE4c7',
      attribute: '#91B4D5',
      property: '#ADD7FF',
      comment: '#767c9d',
      punctuation: '#a6accd',
      plain: '#e4f0fb',
    },
  },
  synthwave84: {
    id: 'synthwave84',
    name: 'SynthWave ’84',
    scheme: 'dark',
    background: '#261f3e',
    foreground: '#ff7edb',
    accent: '#fede5d',
    frame:
      'linear-gradient(to right top, #7f469d, #8242aa, #833db7, #8338c4, #8233d2, #8a35da, #9336e2, #9b38ea, #af41ee, #c24af2, #d554f7, #e65ffb)',
    syntax: {
      keyword: '#fede5d',
      string: '#ff8b39',
      number: '#ff8b39',
      function: '#36f9f6',
      type: '#fe4450',
      tag: '#fe4450',
      attribute: '#ff7edb',
      property: '#ff7edb',
      comment: '#848bbd',
      punctuation: '#ff8b39',
      plain: '#ff7edb',
    },
  },
  vsCodeDark2026: {
    id: 'vsCodeDark2026',
    name: 'VSCode Dark 2026',
    scheme: 'dark',
    background: '#121314',
    foreground: '#BBBEBF',
    accent: '#ff7b72',
    frame: 'linear-gradient(135deg, #3994BC 0%, #d2a8ff 100%)',
    syntax: {
      keyword: '#ff7b72',
      string: '#a5d6ff',
      number: '#b5cea8',
      function: '#d2a8ff',
      type: '#4EC9B0',
      tag: '#7ee787',
      attribute: '#9cdcfe',
      property: '#c9d1d9',
      comment: '#8b949e',
      punctuation: '#BBBEBF',
      plain: '#BBBEBF',
    },
  },
  vsCodeLight2026: {
    id: 'vsCodeLight2026',
    name: 'VSCode Light 2026',
    scheme: 'light',
    background: '#FFFFFF',
    foreground: '#202020',
    accent: '#cf222e',
    frame: 'linear-gradient(135deg, #0069CC 0%, #8250df 100%)',
    syntax: {
      keyword: '#cf222e',
      string: '#0a3069',
      number: '#098658',
      function: '#8250df',
      type: '#267f99',
      tag: '#116329',
      attribute: '#e50000',
      property: '#1f2328',
      comment: '#6e7781',
      punctuation: '#202020',
      plain: '#202020',
    },
  },
  xCodeLight: {
    id: 'xCodeLight',
    name: 'Xcode Light',
    scheme: 'light',
    background: '#FFF',
    foreground: '#191919',
    accent: '#c541ad',
    frame:
      'linear-gradient(to right bottom, #ffcc99, #f6bd83, #edad6e, #e49e59, #da8f44)',
    syntax: {
      keyword: '#c541ad',
      string: '#D23423',
      number: '#322397',
      function: '#9157ea',
      type: '#1E566A',
      tag: '#9157ea',
      attribute: '#59458B',
      property: '#1E566A',
      comment: '#7F8C98',
      punctuation: '#1F1F24',
      plain: '#191919',
    },
  },
};
