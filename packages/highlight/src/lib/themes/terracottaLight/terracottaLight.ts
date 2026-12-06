import {EditorView} from '@codemirror/view';
import {defineEditorTheme} from '../../core';

export const background = '#EEEBD4';
export const foreground = '#111111';

export const terracottaLight = [
  EditorView.theme({
    '&': {backgroundColor: background},
  }),
  defineEditorTheme({
    darkMode: false,
    selection: {
      backgroundColor: '#CEC8B2',
    },
    cursor: {
      color: '#D3481B',
    },
    lineNumbers: {
      color: '#AEA691',
    },
    autocomplete: {
      background: '#F5F3E4',
      border: '#CEC8B2',
      selectedBackground: '#CEC8B2',
      selectedColor: foreground,
    },
    highlight: {
      base: foreground,
      background,
      keywords: '#D3481B',
      moduleKeyword: '#D3481B',
      strings: '#1D4226',
      attrValue: '#1D4226',
      regexp: '#1D4226',
      numbers: '#B64CC7',
      boolean: '#B64CC7',
      atom: '#B64CC7',
      function: '#003E53',
      typeName: '#624A00',
      className: '#624A00',
      tag: '#D3481B',
      attrName: '#624A00',
      propertyName: '#3E3529',
      variableName: foreground,
      comments: '#756C5B',
      punctuation: '#5A5042',
      delimiters: '#5A5042',
      brackets: '#5A5042',
      paren: '#5A5042',
      operators: '#5A5042',
    },
  }),
];
