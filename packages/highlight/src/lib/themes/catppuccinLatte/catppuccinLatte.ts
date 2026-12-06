import {defineEditorTheme} from '../../core';

export const background = '#eff1f5';
export const foreground = '#4c4f69';

export const catppuccinLatte = [
  defineEditorTheme({
    darkMode: false,
    selection: {
      backgroundColor: '#7c7f934d',
    },
    cursor: {
      color: '#dc8a78',
    },
    lineNumbers: {
      color: '#8c8fa1',
    },
    autocomplete: {
      background: '#e6e9ef',
      border: '#acb0be',
      selectedBackground: '#7c7f934d',
      selectedColor: foreground,
    },
    highlight: {
      base: foreground,
      background,
      keywords: '#8839ef',
      moduleKeyword: '#8839ef',
      strings: '#40a02b',
      attrValue: '#40a02b',
      regexp: '#40a02b',
      numbers: '#fe640b',
      boolean: '#fe640b',
      atom: '#fe640b',
      function: '#1e66f5',
      typeName: '#df8e1d',
      className: '#df8e1d',
      tag: '#1e66f5',
      attrName: '#df8e1d',
      propertyName: '#4c4f69',
      variableName: '#4c4f69',
      comments: '#7c7f93',
      punctuation: '#7c7f93',
      delimiters: '#7c7f93',
      brackets: '#7c7f93',
      paren: '#7c7f93',
      operators: '#179299',
    },
  }),
];
