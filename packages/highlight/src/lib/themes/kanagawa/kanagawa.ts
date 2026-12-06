import {defineEditorTheme} from '../../core';

export const background = '#1F1F28';
export const foreground = '#DCD7BA';

export const kanagawa = [
  defineEditorTheme({
    darkMode: true,
    selection: {
      backgroundColor: '#223249',
    },
    cursor: {
      color: '#DCD7BA',
    },
    lineNumbers: {
      color: '#54546D',
    },
    autocomplete: {
      background: '#223249',
      border: '#54546D',
      selectedBackground: '#223249',
      selectedColor: foreground,
    },
    highlight: {
      base: foreground,
      background,
      keywords: '#957FB8',
      moduleKeyword: '#957FB8',
      strings: '#98BB6C',
      attrValue: '#98BB6C',
      regexp: '#98BB6C',
      numbers: '#D27E99',
      boolean: '#FFA066',
      atom: '#FFA066',
      function: '#7E9CD8',
      typeName: '#7AA89F',
      className: '#7AA89F',
      tag: '#7FB4CA',
      attrName: '#E6C384',
      propertyName: '#E6C384',
      variableName: '#DCD7BA',
      comments: '#727169',
      punctuation: '#9CABCA',
      delimiters: '#9CABCA',
      brackets: '#9CABCA',
      paren: '#9CABCA',
      operators: '#C0A36E',
    },
  }),
];
