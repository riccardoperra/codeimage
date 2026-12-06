import {defineEditorTheme} from '../../core';

export const background = '#1a1b26';
export const foreground = '#a9b1d6';

export const tokyoNight = [
  defineEditorTheme({
    darkMode: true,
    selection: {
      backgroundColor: '#515c7e4d',
    },
    cursor: {
      color: '#c0caf5',
    },
    lineNumbers: {
      color: '#363b54',
    },
    autocomplete: {
      background: '#16161e',
      border: '#101014',
      selectedBackground: '#515c7e4d',
      selectedColor: foreground,
    },
    highlight: {
      base: foreground,
      background,
      keywords: '#bb9af7',
      moduleKeyword: '#bb9af7',
      strings: '#9ece6a',
      attrValue: '#9ece6a',
      regexp: '#9ece6a',
      numbers: '#ff9e64',
      boolean: '#ff9e64',
      atom: '#ff9e64',
      function: '#7aa2f7',
      typeName: '#0db9d7',
      className: '#0db9d7',
      tag: '#f7768e',
      attrName: '#bb9af7',
      propertyName: '#7dcfff',
      variableName: '#c0caf5',
      comments: '#51597d',
      punctuation: '#89ddff',
      delimiters: '#89ddff',
      brackets: '#89ddff',
      paren: '#89ddff',
      operators: '#89ddff',
    },
  }),
];
