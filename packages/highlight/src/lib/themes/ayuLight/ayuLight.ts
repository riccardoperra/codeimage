import {defineEditorTheme} from '../../core';

export const background = '#fcfcfc';
export const foreground = '#020a12a3';

export const ayuLight = [
  defineEditorTheme({
    darkMode: false,
    selection: {
      backgroundColor: '#035bd626',
    },
    cursor: {
      color: '#f29718',
    },
    lineNumbers: {
      color: '#021a3c31',
    },
    autocomplete: {
      background: '#fafafa',
      border: '#6b7d8f1f',
      selectedBackground: '#035bd626',
      selectedColor: foreground,
    },
    highlight: {
      base: foreground,
      background,
      keywords: '#fa8532',
      moduleKeyword: '#fa8532',
      strings: '#86b300',
      attrValue: '#86b300',
      regexp: '#86b300',
      numbers: '#a37acc',
      boolean: '#a37acc',
      atom: '#a37acc',
      function: '#eba400',
      typeName: '#22a4e6',
      className: '#22a4e6',
      tag: '#55b4d4',
      attrName: '#eba400',
      propertyName: '#020a12a3',
      variableName: '#020a12a3',
      comments: '#adaeb1',
      punctuation: '#020a1272',
      delimiters: '#020a1272',
      brackets: '#020a1272',
      paren: '#020a1272',
      operators: '#f2a191',
    },
  }),
];
