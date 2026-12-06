import {EditorView} from '@codemirror/view';
import {defineEditorTheme} from '../../core';

export const background = '#111111';
export const foreground = '#EEEBD4';

export const terracottaDark = [
  EditorView.theme({
    '&': {backgroundColor: background},
  }),
  defineEditorTheme({
    darkMode: true,
    selection: {
      backgroundColor: '#3E3529',
    },
    cursor: {
      color: '#E06E49',
    },
    lineNumbers: {
      color: '#5A5042',
    },
    autocomplete: {
      background: '#1A1814',
      border: '#3E3529',
      selectedBackground: '#3E3529',
      selectedColor: foreground,
    },
    highlight: {
      base: foreground,
      background,
      keywords: '#E06E49',
      moduleKeyword: '#E06E49',
      strings: '#69BC75',
      attrValue: '#69BC75',
      regexp: '#69BC75',
      numbers: '#C56DCF',
      boolean: '#C56DCF',
      atom: '#C56DCF',
      function: '#61ADBF',
      typeName: '#F4D648',
      className: '#F4D648',
      tag: '#E06E49',
      attrName: '#F4D648',
      propertyName: '#CEC8B2',
      variableName: foreground,
      comments: '#756C5B',
      punctuation: '#AEA691',
      delimiters: '#AEA691',
      brackets: '#AEA691',
      paren: '#AEA691',
      operators: '#AEA691',
    },
  }),
];
