import {HighlightStyle, syntaxHighlighting} from '@codemirror/language';
import {tags as t} from '@lezer/highlight';
import {defineEditorTheme} from '../../core';

export const background = '#292828';
export const foreground = '#d4be98';

export const gruvboxMaterialDark = [
  syntaxHighlighting(
    HighlightStyle.define([
      {tag: [t.definitionKeyword, t.modifier], color: '#e78a4e'},
    ]),
  ),
  defineEditorTheme({
    darkMode: true,
    selection: {
      backgroundColor: '#504945b0',
    },
    cursor: {
      color: '#d4be98',
    },
    lineNumbers: {
      color: '#7c6f64',
    },
    autocomplete: {
      background: '#383432',
      border: '#383432',
      selectedBackground: '#504945b0',
      selectedColor: foreground,
    },
    highlight: {
      base: foreground,
      background,
      keywords: '#ea6962',
      moduleKeyword: '#ea6962',
      strings: '#d8a657',
      attrValue: '#d8a657',
      regexp: '#d8a657',
      numbers: '#d3869b',
      boolean: '#d3869b',
      atom: '#d3869b',
      function: '#a9b665',
      typeName: '#89b482',
      className: '#89b482',
      tag: '#e78a4e',
      attrName: '#a9b665',
      propertyName: '#d4be98',
      variableName: '#d4be98',
      comments: '#928374',
      punctuation: '#d4be98',
      delimiters: '#d4be98',
      brackets: '#d4be98',
      paren: '#d4be98',
      operators: '#e78a4e',
    },
  }),
];
