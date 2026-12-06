import {defineEditorTheme} from '../../core';

export const background = '#1e1e2e';
export const foreground = '#cdd6f4';

export const catppuccinMocha = [
  defineEditorTheme({
    darkMode: true,
    selection: {
      backgroundColor: '#9399b240',
    },
    cursor: {
      color: '#f5e0dc',
    },
    lineNumbers: {
      color: '#7f849c',
    },
    autocomplete: {
      background: '#181825',
      border: '#585b70',
      selectedBackground: '#9399b240',
      selectedColor: foreground,
    },
    highlight: {
      base: foreground,
      background,
      keywords: '#cba6f7',
      moduleKeyword: '#cba6f7',
      strings: '#a6e3a1',
      attrValue: '#a6e3a1',
      regexp: '#a6e3a1',
      numbers: '#fab387',
      boolean: '#fab387',
      atom: '#fab387',
      function: '#89b4fa',
      typeName: '#f9e2af',
      className: '#f9e2af',
      tag: '#89b4fa',
      attrName: '#f9e2af',
      propertyName: '#cdd6f4',
      variableName: '#cdd6f4',
      comments: '#9399b2',
      punctuation: '#9399b2',
      delimiters: '#9399b2',
      brackets: '#9399b2',
      paren: '#9399b2',
      operators: '#94e2d5',
    },
  }),
];
