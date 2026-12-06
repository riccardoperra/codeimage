import {HighlightStyle, syntaxHighlighting} from '@codemirror/language';
import {tags as t} from '@lezer/highlight';
import {defineEditorTheme} from '../../core';

export const background = '#ffffff';
export const foreground = '#393a34';

export const vitesseLight = [
  syntaxHighlighting(
    HighlightStyle.define([
      {tag: [t.definitionKeyword, t.modifier], color: '#ab5959'},
    ]),
  ),
  defineEditorTheme({
    darkMode: false,
    selection: {
      backgroundColor: '#22222218',
    },
    cursor: {
      color: '#393a34',
    },
    lineNumbers: {
      color: '#393a3450',
    },
    autocomplete: {
      background: '#ffffff',
      border: '#393a3450',
      selectedBackground: '#22222218',
      selectedColor: foreground,
    },
    highlight: {
      base: foreground,
      background,
      keywords: '#1e754f',
      moduleKeyword: '#1e754f',
      strings: '#b56959',
      attrValue: '#b56959',
      regexp: '#b56959',
      numbers: '#2f798a',
      boolean: '#1e754f',
      atom: '#1e754f',
      function: '#59873a',
      typeName: '#2e8f82',
      className: '#2e8f82',
      tag: '#1e754f',
      attrName: '#b07d48',
      propertyName: '#b07d48',
      variableName: '#b07d48',
      comments: '#a0ada0',
      punctuation: '#999999',
      delimiters: '#999999',
      brackets: '#999999',
      paren: '#999999',
      operators: '#999999',
    },
  }),
];
