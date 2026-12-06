import {HighlightStyle, syntaxHighlighting} from '@codemirror/language';
import {tags as t} from '@lezer/highlight';
import {defineEditorTheme} from '../../core';

export const background = '#FFF8E8';
export const foreground = '#27272A';

export const tanstackLight = [
  syntaxHighlighting(
    HighlightStyle.define([
      {
        tag: [t.definitionKeyword, t.modifier, t.bool, t.null],
        color: '#1D4ED8',
      },
      {tag: t.definition(t.variableName), color: '#92400E'},
    ]),
  ),
  defineEditorTheme({
    darkMode: false,
    selection: {
      backgroundColor: '#1D4ED833',
    },
    cursor: {
      color: '#A21CAF',
    },
    lineNumbers: {
      color: '#A1A1AA',
    },
    autocomplete: {
      background: '#FFFDF6',
      border: '#E4DCC8',
      selectedBackground: '#1D4ED833',
      selectedColor: foreground,
    },
    highlight: {
      base: foreground,
      background,
      keywords: '#A21CAF',
      moduleKeyword: '#A21CAF',
      strings: '#047857',
      attrValue: '#047857',
      regexp: '#047857',
      numbers: '#92400E',
      boolean: '#1D4ED8',
      atom: '#1D4ED8',
      function: '#0E7490',
      typeName: '#0E7490',
      className: '#0E7490',
      tag: '#1D4ED8',
      attrName: '#92400E',
      propertyName: foreground,
      variableName: foreground,
      comments: '#71717A',
      punctuation: foreground,
      delimiters: foreground,
      brackets: foreground,
      paren: foreground,
      operators: foreground,
    },
  }),
];
