import {defineEditorTheme} from '../../core';

export const background = '#faf4ed';
export const foreground = '#575279';

export const rosePineDawn = [
  defineEditorTheme({
    darkMode: false,
    selection: {
      backgroundColor: '#6e6a8614',
    },
    cursor: {
      color: '#9893a5',
    },
    lineNumbers: {
      color: '#797593',
    },
    autocomplete: {
      background: '#fffaf3',
      border: '#0000',
      selectedBackground: '#6e6a8614',
      selectedColor: foreground,
    },
    highlight: {
      base: foreground,
      background,
      keywords: '#286983',
      moduleKeyword: '#286983',
      strings: '#ea9d34',
      attrValue: '#ea9d34',
      regexp: '#ea9d34',
      numbers: '#d7827e',
      boolean: '#d7827e',
      atom: '#d7827e',
      function: '#d7827e',
      typeName: '#56949f',
      className: '#56949f',
      tag: '#56949f',
      attrName: '#907aa9',
      propertyName: '#575279',
      variableName: '#575279',
      comments: '#9893a5',
      punctuation: '#797593',
      delimiters: '#797593',
      brackets: '#797593',
      paren: '#797593',
      operators: '#286983',
    },
  }),
];
