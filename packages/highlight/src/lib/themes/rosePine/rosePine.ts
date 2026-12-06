import {defineEditorTheme} from '../../core';

export const background = '#191724';
export const foreground = '#e0def4';

export const rosePine = [
  defineEditorTheme({
    darkMode: true,
    selection: {
      backgroundColor: '#6e6a8633',
    },
    cursor: {
      color: '#6e6a86',
    },
    lineNumbers: {
      color: '#908caa',
    },
    autocomplete: {
      background: '#1f1d2e',
      border: '#0000',
      selectedBackground: '#6e6a8633',
      selectedColor: foreground,
    },
    highlight: {
      base: foreground,
      background,
      keywords: '#31748f',
      moduleKeyword: '#31748f',
      strings: '#f6c177',
      attrValue: '#f6c177',
      regexp: '#f6c177',
      numbers: '#ebbcba',
      boolean: '#ebbcba',
      atom: '#ebbcba',
      function: '#ebbcba',
      typeName: '#9ccfd8',
      className: '#9ccfd8',
      tag: '#9ccfd8',
      attrName: '#c4a7e7',
      propertyName: '#e0def4',
      variableName: '#e0def4',
      comments: '#6e6a86',
      punctuation: '#908caa',
      delimiters: '#908caa',
      brackets: '#908caa',
      paren: '#908caa',
      operators: '#31748f',
    },
  }),
];
