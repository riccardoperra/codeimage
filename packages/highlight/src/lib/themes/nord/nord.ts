import {defineEditorTheme} from '../../core';

export const background = '#2e3440';
export const foreground = '#d8dee9';

export const nord = [
  defineEditorTheme({
    darkMode: true,
    selection: {
      backgroundColor: '#434c5ecc',
    },
    cursor: {
      color: '#d8dee9',
    },
    lineNumbers: {
      color: '#4c566a',
    },
    autocomplete: {
      background: '#2e3440',
      border: '#3b4252',
      selectedBackground: '#434c5ecc',
      selectedColor: foreground,
    },
    highlight: {
      base: foreground,
      background,
      keywords: '#81A1C1',
      moduleKeyword: '#81A1C1',
      strings: '#A3BE8C',
      attrValue: '#A3BE8C',
      regexp: '#A3BE8C',
      numbers: '#B48EAD',
      boolean: '#81A1C1',
      atom: '#81A1C1',
      function: '#88C0D0',
      typeName: '#8FBCBB',
      className: '#8FBCBB',
      tag: '#81A1C1',
      attrName: '#8FBCBB',
      propertyName: '#D8DEE9',
      variableName: '#d8dee9',
      comments: '#616E88',
      punctuation: '#ECEFF4',
      delimiters: '#ECEFF4',
      brackets: '#ECEFF4',
      paren: '#ECEFF4',
      operators: '#81A1C1',
    },
  }),
];
