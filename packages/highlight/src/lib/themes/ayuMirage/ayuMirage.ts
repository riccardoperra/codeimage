import {defineEditorTheme} from '../../core';

export const background = '#242936';
export const foreground = '#fefaecc4';

export const ayuMirage = [
  defineEditorTheme({
    darkMode: true,
    selection: {
      backgroundColor: '#409fff40',
    },
    cursor: {
      color: '#ffcc66',
    },
    lineNumbers: {
      color: '#d3e3fc39',
    },
    autocomplete: {
      background: '#282e3b',
      border: '#171b24',
      selectedBackground: '#409fff40',
      selectedColor: foreground,
    },
    highlight: {
      base: foreground,
      background,
      keywords: '#ffa659',
      moduleKeyword: '#ffa659',
      strings: '#d5ff80',
      attrValue: '#d5ff80',
      regexp: '#d5ff80',
      numbers: '#dfbfff',
      boolean: '#dfbfff',
      atom: '#dfbfff',
      function: '#ffcd66',
      typeName: '#73d0ff',
      className: '#73d0ff',
      tag: '#5ccfe6',
      attrName: '#ffcd66',
      propertyName: '#fefaecc4',
      variableName: '#fefaecc4',
      comments: '#6e7c8f',
      punctuation: '#fefaec89',
      delimiters: '#fefaec89',
      brackets: '#fefaec89',
      paren: '#fefaec89',
      operators: '#f29e74',
    },
  }),
];
