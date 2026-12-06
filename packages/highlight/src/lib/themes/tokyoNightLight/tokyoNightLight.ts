import {defineEditorTheme} from '../../core';

export const background = '#e6e7ed';
export const foreground = '#343b59';

export const tokyoNightLight = [
  defineEditorTheme({
    darkMode: false,
    selection: {
      backgroundColor: '#acb0bf40',
    },
    cursor: {
      color: '#363c4d',
    },
    lineNumbers: {
      color: '#9da0ab',
    },
    autocomplete: {
      background: '#dcdee3',
      border: '#c1c2c7',
      selectedBackground: '#acb0bf40',
      selectedColor: foreground,
    },
    highlight: {
      base: foreground,
      background,
      keywords: '#65359d',
      moduleKeyword: '#65359d',
      strings: '#385f0d',
      attrValue: '#385f0d',
      regexp: '#385f0d',
      numbers: '#965027',
      boolean: '#965027',
      atom: '#965027',
      function: '#2959aa',
      typeName: '#006c86',
      className: '#006c86',
      tag: '#8c4351',
      attrName: '#65359d',
      propertyName: '#0f4b6e',
      variableName: '#343b58',
      comments: '#888b94',
      punctuation: '#006C86',
      delimiters: '#006C86',
      brackets: '#006C86',
      paren: '#006C86',
      operators: '#006C86',
    },
  }),
];
