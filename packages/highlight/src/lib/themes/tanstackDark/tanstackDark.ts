import {HighlightStyle, syntaxHighlighting} from '@codemirror/language';
import {tags as t} from '@lezer/highlight';
import {defineEditorTheme} from '../../core';

export const background = '#0D1015';
export const foreground = '#D4D4D8';

export const tanstackDark = [
  syntaxHighlighting(
    HighlightStyle.define([
      {
        tag: [t.definitionKeyword, t.modifier, t.bool, t.null],
        color: '#7DD3FC',
      },
      {tag: t.definition(t.variableName), color: '#FDE68A'},
    ]),
  ),
  defineEditorTheme({
    darkMode: true,
    selection: {
      backgroundColor: '#7DD3FC33',
    },
    cursor: {
      color: '#F0ABFC',
    },
    lineNumbers: {
      color: '#52525B',
    },
    autocomplete: {
      background: '#11151B',
      border: '#27272A',
      selectedBackground: '#7DD3FC33',
      selectedColor: foreground,
    },
    highlight: {
      base: foreground,
      background,
      keywords: '#F0ABFC',
      moduleKeyword: '#F0ABFC',
      strings: '#6EE7B7',
      attrValue: '#6EE7B7',
      regexp: '#6EE7B7',
      numbers: '#FDE68A',
      boolean: '#7DD3FC',
      atom: '#7DD3FC',
      function: '#67E8F9',
      typeName: '#67E8F9',
      className: '#67E8F9',
      tag: '#7DD3FC',
      attrName: '#FDE68A',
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
