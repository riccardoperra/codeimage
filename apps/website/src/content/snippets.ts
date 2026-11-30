import type {Snippet} from './code';

export const heroSnippet: Snippet = {
  name: 'snippet.tsx',
  language: 'TypeScript',
  // oxfmt-ignore
  lines: [
    [{text: 'import', kind: 'keyword'}, {text: ' {', kind: 'punctuation'}, {text: 'createSignal', kind: 'plain'}, {text: '}', kind: 'punctuation'}, {text: ' from', kind: 'keyword'}, {text: " 'solid-js'", kind: 'string'}, {text: ';', kind: 'punctuation'}],
    [],
    [{text: 'export', kind: 'keyword'}, {text: ' function', kind: 'keyword'}, {text: ' Snippet', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'props', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}, {text: 'code', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' string', kind: 'type'}, {text: '}', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '  const', kind: 'keyword'}, {text: ' [', kind: 'punctuation'}, {text: 'copied', kind: 'plain'}, {text: ',', kind: 'punctuation'}, {text: ' setCopied', kind: 'plain'}, {text: ']', kind: 'punctuation'}, {text: ' =', kind: 'punctuation'}, {text: ' createSignal', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'false', kind: 'number'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '  const', kind: 'keyword'}, {text: ' copy', kind: 'function'}, {text: ' =', kind: 'punctuation'}, {text: ' (', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ' =>', kind: 'punctuation'}, {text: ' navigator', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'clipboard', kind: 'plain'}],
    [{text: '    .', kind: 'punctuation'}, {text: 'writeText', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'props', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'code', kind: 'plain'}, {text: ')', kind: 'punctuation'}],
    [{text: '    .', kind: 'punctuation'}, {text: 'then', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: '(', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ' =>', kind: 'punctuation'}, {text: ' setCopied', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'true', kind: 'number'}, {text: ')', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [],
    [{text: '  return', kind: 'keyword'}, {text: ' (', kind: 'punctuation'}],
    [{text: '    <', kind: 'punctuation'}, {text: 'button', kind: 'tag'}, {text: ' onClick', kind: 'attribute'}, {text: '=', kind: 'punctuation'}, {text: '{', kind: 'punctuation'}, {text: 'copy', kind: 'plain'}, {text: '}', kind: 'punctuation'}, {text: '>', kind: 'punctuation'}],
    [{text: '      {', kind: 'punctuation'}, {text: 'copied', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ' ?', kind: 'punctuation'}, {text: " 'Copied'", kind: 'string'}, {text: ' :', kind: 'punctuation'}, {text: " 'Copy", kind: 'string'}, {text: " code'", kind: 'string'}, {text: '}', kind: 'punctuation'}],
    [{text: '    </', kind: 'punctuation'}, {text: 'button', kind: 'tag'}, {text: '>', kind: 'punctuation'}],
    [{text: '  )', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '}', kind: 'punctuation'}],
  ],
};

export const heroSnippetWithCatch: Snippet = {
  name: 'snippet.tsx',
  language: 'TypeScript',
  // oxfmt-ignore
  lines: [
    [{text: 'import', kind: 'keyword'}, {text: ' {', kind: 'punctuation'}, {text: 'createSignal', kind: 'plain'}, {text: '}', kind: 'punctuation'}, {text: ' from', kind: 'keyword'}, {text: " 'solid-js'", kind: 'string'}, {text: ';', kind: 'punctuation'}],
    [],
    [{text: 'export', kind: 'keyword'}, {text: ' function', kind: 'keyword'}, {text: ' Snippet', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'props', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}, {text: 'code', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' string', kind: 'type'}, {text: '}', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '  const', kind: 'keyword'}, {text: ' [', kind: 'punctuation'}, {text: 'copied', kind: 'plain'}, {text: ',', kind: 'punctuation'}, {text: ' setCopied', kind: 'plain'}, {text: ']', kind: 'punctuation'}, {text: ' =', kind: 'punctuation'}, {text: ' createSignal', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'false', kind: 'number'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '  const', kind: 'keyword'}, {text: ' copy', kind: 'function'}, {text: ' =', kind: 'punctuation'}, {text: ' (', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ' =>', kind: 'punctuation'}, {text: ' navigator', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'clipboard', kind: 'plain'}],
    [{text: '    .', kind: 'punctuation'}, {text: 'writeText', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'props', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'code', kind: 'plain'}, {text: ')', kind: 'punctuation'}],
    [{text: '    .', kind: 'punctuation'}, {text: 'then', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: '(', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ' =>', kind: 'punctuation'}, {text: ' setCopied', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'true', kind: 'number'}, {text: ')', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}],
    [{text: '    .', kind: 'punctuation'}, {text: 'catch', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: '(', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ' =>', kind: 'punctuation'}, {text: ' setCopied', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'false', kind: 'number'}, {text: ')', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [],
    [{text: '  return', kind: 'keyword'}, {text: ' (', kind: 'punctuation'}],
    [{text: '    <', kind: 'punctuation'}, {text: 'button', kind: 'tag'}, {text: ' onClick', kind: 'attribute'}, {text: '=', kind: 'punctuation'}, {text: '{', kind: 'punctuation'}, {text: 'copy', kind: 'plain'}, {text: '}', kind: 'punctuation'}, {text: '>', kind: 'punctuation'}],
    [{text: '      {', kind: 'punctuation'}, {text: 'copied', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ' ?', kind: 'punctuation'}, {text: " 'Copied'", kind: 'string'}, {text: ' :', kind: 'punctuation'}, {text: " 'Copy", kind: 'string'}, {text: " code'", kind: 'string'}, {text: '}', kind: 'punctuation'}],
    [{text: '    </', kind: 'punctuation'}, {text: 'button', kind: 'tag'}, {text: '>', kind: 'punctuation'}],
    [{text: '  )', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '}', kind: 'punctuation'}],
  ],
};
