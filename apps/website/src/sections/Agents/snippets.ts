import type {BandMarks, Snippet} from '~/content/code';

export const counterSnippet: Snippet = {
  name: 'index.tsx',
  language: 'TypeScript',
  // oxfmt-ignore
  lines: [
    [{text: 'function', kind: 'keyword'}, {text: ' Counter', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '  const', kind: 'keyword'}, {text: ' [', kind: 'punctuation'}, {text: 'count', kind: 'plain'}, {text: ',', kind: 'punctuation'}, {text: ' setCount', kind: 'plain'}, {text: ']', kind: 'punctuation'}, {text: ' =', kind: 'punctuation'}, {text: ' createSignal', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: '0', kind: 'number'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [],
    [{text: '  setInterval', kind: 'function'}, {text: '(', kind: 'punctuation'}],
    [{text: '    (', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ' =>', kind: 'punctuation'}, {text: ' setCount', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'count', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ' +', kind: 'punctuation'}, {text: ' 1', kind: 'number'}, {text: ')', kind: 'punctuation'}, {text: ',', kind: 'punctuation'}],
    [{text: '    1000', kind: 'number'}],
    [{text: '  )', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [],
    [{text: '  return', kind: 'keyword'}, {text: ' <', kind: 'punctuation'}, {text: 'div', kind: 'tag'}, {text: '>', kind: 'punctuation'}, {text: 'The count is', kind: 'plain'}, {text: ' {', kind: 'punctuation'}, {text: 'count', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: '}', kind: 'punctuation'}, {text: '</', kind: 'punctuation'}, {text: 'div', kind: 'tag'}, {text: '>', kind: 'punctuation'}],
    [{text: '}', kind: 'punctuation'}],
  ],
};

export const fixSnippet: Snippet = {
  name: 'search.ts',
  language: 'TypeScript',
  // oxfmt-ignore
  lines: [
    [{text: 'export', kind: 'keyword'}, {text: ' async', kind: 'keyword'}, {text: ' function', kind: 'keyword'}, {text: ' search', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'query', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' string', kind: 'type'}, {text: ')', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '  const', kind: 'keyword'}, {text: ' q', kind: 'plain'}, {text: ' =', kind: 'punctuation'}, {text: ' encodeURIComponent', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'query', kind: 'plain'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '  const', kind: 'keyword'}, {text: ' res', kind: 'plain'}, {text: ' =', kind: 'punctuation'}, {text: ' await', kind: 'keyword'}, {text: ' fetch', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: '`/api/search?q=${q}`', kind: 'string'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '  if', kind: 'keyword'}, {text: ' (', kind: 'punctuation'}, {text: '!', kind: 'punctuation'}, {text: 'res', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'ok', kind: 'property'}, {text: ')', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '    throw', kind: 'keyword'}, {text: ' new', kind: 'keyword'}, {text: ' Error', kind: 'type'}, {text: '(', kind: 'punctuation'}, {text: '`Search failed: ${res.status}`', kind: 'string'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '  }', kind: 'punctuation'}],
    [{text: '  return', kind: 'keyword'}, {text: ' res', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'json', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '}', kind: 'punctuation'}],
  ],
};

export const fixDiffSnippet: Snippet = {
  name: 'search.ts',
  language: 'TypeScript',
  // oxfmt-ignore
  lines: [
    [{text: 'export', kind: 'keyword'}, {text: ' async', kind: 'keyword'}, {text: ' function', kind: 'keyword'}, {text: ' search', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'query', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' string', kind: 'type'}, {text: ')', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '  const', kind: 'keyword'}, {text: ' res', kind: 'plain'}, {text: ' =', kind: 'punctuation'}, {text: ' await', kind: 'keyword'}, {text: ' fetch', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: '`/api/search?q=${query}`', kind: 'string'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '  const', kind: 'keyword'}, {text: ' q', kind: 'plain'}, {text: ' =', kind: 'punctuation'}, {text: ' encodeURIComponent', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'query', kind: 'plain'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '  const', kind: 'keyword'}, {text: ' res', kind: 'plain'}, {text: ' =', kind: 'punctuation'}, {text: ' await', kind: 'keyword'}, {text: ' fetch', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: '`/api/search?q=${q}`', kind: 'string'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '  if', kind: 'keyword'}, {text: ' (', kind: 'punctuation'}, {text: '!', kind: 'punctuation'}, {text: 'res', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'ok', kind: 'property'}, {text: ')', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '    throw', kind: 'keyword'}, {text: ' new', kind: 'keyword'}, {text: ' Error', kind: 'type'}, {text: '(', kind: 'punctuation'}, {text: '`Search failed: ${res.status}`', kind: 'string'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '  }', kind: 'punctuation'}],
  ],
};

export const fixDiffMarks: BandMarks = {2: 'removed', 3: 'added', 4: 'added'};

export function sourceOf(snippet: Snippet): string {
  return snippet.lines
    .map(line => line.map(token => token.text).join(''))
    .join('\n');
}
