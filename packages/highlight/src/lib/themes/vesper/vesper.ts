import {EditorView} from '@codemirror/view';
import {defineEditorTheme} from '../../core';

export const background = '#101010';
export const foreground = '#FFFFFF';

export const vesper = [
  EditorView.theme({
    '&': {backgroundColor: background},
  }),
  defineEditorTheme({
    darkMode: true,
    selection: {
      backgroundColor: '#FFFFFF25',
    },
    cursor: {
      color: '#FFC799',
    },
    lineNumbers: {
      color: '#505050',
    },
    autocomplete: {
      background: '#161616',
      border: '#282828',
      selectedBackground: '#FFFFFF25',
      selectedColor: foreground,
    },
    highlight: {
      base: foreground,
      background,
      keywords: '#A0A0A0',
      moduleKeyword: '#A0A0A0',
      strings: '#99FFE4',
      attrValue: '#99FFE4',
      regexp: '#99FFE4',
      numbers: '#FFC799',
      boolean: '#FFC799',
      atom: '#FFC799',
      function: '#FFC799',
      typeName: '#FFC799',
      className: '#FFC799',
      tag: '#FFC799',
      attrName: '#A0A0A0',
      propertyName: '#FFFFFF',
      variableName: foreground,
      comments: '#8B8B8B94',
      punctuation: '#A0A0A0',
      delimiters: '#A0A0A0',
      brackets: '#A0A0A0',
      paren: '#A0A0A0',
      operators: '#A0A0A0',
    },
  }),
];
