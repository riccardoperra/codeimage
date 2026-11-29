import type {Border, Snippet, Surface, WindowStyle} from './code';
import type {EditorThemeId} from './themes';

export const looksCopy = {
  windows: {
    title: 'Three windows.',
    body: 'Card, Editor or Terminal. The new Accent wash surface and Hairline border take their colour from the theme.',
    window: 'Window',
    surface: 'Surface',
    border: 'Border',
    preview: 'Preview of the window',
    windowStyles: {
      card: 'Card',
      editor: 'Editor',
      terminal: 'Terminal',
    } satisfies Record<WindowStyle, string>,
    surfaces: {solid: 'Solid', wash: 'Accent wash'} satisfies Record<
      Surface,
      string
    >,
    borders: {none: 'None', hairline: 'Hairline'} satisfies Record<
      Border,
      string
    >,
  },
  themes: {
    title: '30 editor themes.',
    body: 'Hover a theme to preview it. The one you pick also colours the window.',
    schemes: {dark: 'Dark', light: 'Light'},
  },
  notes: [
    {
      title: '30 languages.',
      body: 'TypeScript, Python, Rust, Go, SQL and 25 more.',
    },
    {title: 'Several files in one image.', body: 'Tabs, as in your editor.'},
    {title: 'Presets.', body: 'Save a look and apply it to the next snippet.'},
    {
      title: 'Your snippets, saved.',
      body: 'Sign in to keep projects and open them from any device.',
    },
  ],
} as const;

export const looksThemeIds: readonly EditorThemeId[] = [
  'dracula',
  'nightOwlTheme',
  'githubLight',
  'synthwave84',
  'poimandres',
  'vsCodeDark2026',
  'xCodeLight',
  'materialOcean',
];

export const looksWindowStyles: readonly WindowStyle[] = [
  'card',
  'editor',
  'terminal',
];

export const looksSurfaces: readonly Surface[] = ['solid', 'wash'];

export const looksBorders: readonly Border[] = ['none', 'hairline'];

export const windowSnippet: Snippet = {
  name: 'greet.ts',
  language: 'TypeScript',
  // oxfmt-ignore
  lines: [
    [{text: 'export', kind: 'keyword'}, {text: ' function', kind: 'keyword'}, {text: ' greet', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'name', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' string', kind: 'type'}, {text: ')', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '  const', kind: 'keyword'}, {text: ' hour', kind: 'plain'}, {text: ' =', kind: 'punctuation'}, {text: ' new', kind: 'keyword'}, {text: ' Date', kind: 'type'}, {text: '(', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: '.', kind: 'punctuation'}, {text: 'getHours', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '  const', kind: 'keyword'}, {text: ' part', kind: 'plain'}, {text: ' =', kind: 'punctuation'}, {text: ' hour', kind: 'plain'}, {text: ' <', kind: 'punctuation'}, {text: ' 12', kind: 'number'}, {text: ' ?', kind: 'punctuation'}, {text: " 'morning'", kind: 'string'}, {text: ' :', kind: 'punctuation'}, {text: " 'evening'", kind: 'string'}, {text: ';', kind: 'punctuation'}],
    [{text: '  return', kind: 'keyword'}, {text: ' `Good', kind: 'string'}, {text: ' ${part},', kind: 'string'}, {text: ' ${name}!`', kind: 'string'}, {text: ';', kind: 'punctuation'}],
    [{text: '}', kind: 'punctuation'}],
  ],
};

export const themeSnippet: Snippet = {
  name: 'badge.tsx',
  language: 'TypeScript',
  // oxfmt-ignore
  lines: [
    [{text: '//', kind: 'comment'}, {text: ' The', kind: 'comment'}, {text: ' same', kind: 'comment'}, {text: ' snippet,', kind: 'comment'}, {text: ' in', kind: 'comment'}, {text: ' every', kind: 'comment'}, {text: ' theme.', kind: 'comment'}],
    [{text: 'export', kind: 'keyword'}, {text: ' function', kind: 'keyword'}, {text: ' Badge', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: '{', kind: 'punctuation'}, {text: 'label', kind: 'plain'}, {text: '}', kind: 'punctuation'}, {text: ':', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}, {text: 'label', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' string', kind: 'type'}, {text: '}', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '  const', kind: 'keyword'}, {text: ' size', kind: 'plain'}, {text: ' =', kind: 'punctuation'}, {text: ' 12', kind: 'number'}, {text: ';', kind: 'punctuation'}],
    [{text: '  return', kind: 'keyword'}, {text: ' <', kind: 'punctuation'}, {text: 'span', kind: 'plain'}, {text: ' class', kind: 'keyword'}, {text: '=', kind: 'punctuation'}, {text: '"badge"', kind: 'string'}, {text: '>', kind: 'punctuation'}, {text: '{', kind: 'punctuation'}, {text: 'label', kind: 'plain'}, {text: '}', kind: 'punctuation'}, {text: '</', kind: 'punctuation'}, {text: 'span', kind: 'tag'}, {text: '>', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '}', kind: 'punctuation'}],
  ],
};
