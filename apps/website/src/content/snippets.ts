import type {BandMarks, CodeLine, Snippet} from './code';

const headerLineIndex = 8;
const headerLine: CodeLine = [
  {text: '      headers', kind: 'property'},
  {text: ':', kind: 'punctuation'},
  {text: ' {', kind: 'punctuation'},
  {text: " 'Content-Type'", kind: 'string'},
  {text: ':', kind: 'punctuation'},
  {text: " 'text/plain'", kind: 'string'},
  {text: ' }', kind: 'punctuation'},
  {text: ',', kind: 'punctuation'},
];

export const heroSnippet: Snippet = {
  name: 'draft.ts',
  language: 'TypeScript',
  // oxfmt-ignore
  lines: [
    [{text: 'import', kind: 'keyword'}, {text: ' {', kind: 'punctuation'}, {text: ' action', kind: 'plain'}, {text: ',', kind: 'punctuation'}, {text: ' createSignal', kind: 'plain'}, {text: ' }', kind: 'punctuation'}, {text: ' from', kind: 'keyword'}, {text: " 'solid-js'", kind: 'string'}, {text: ';', kind: 'punctuation'}],
    [],
    [{text: 'export', kind: 'keyword'}, {text: ' function', kind: 'keyword'}, {text: ' createDraft', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '  const', kind: 'keyword'}, {text: ' [', kind: 'punctuation'}, {text: 'saved', kind: 'plain'}, {text: ',', kind: 'punctuation'}, {text: ' setSaved', kind: 'plain'}, {text: ']', kind: 'punctuation'}, {text: ' =', kind: 'punctuation'}, {text: ' createSignal', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'false', kind: 'number'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [],
    [{text: '  const', kind: 'keyword'}, {text: ' save', kind: 'plain'}, {text: ' =', kind: 'punctuation'}, {text: ' action', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'function', kind: 'keyword'}, {text: '*', kind: 'punctuation'}, {text: ' (', kind: 'punctuation'}, {text: 'text', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' string', kind: 'type'}, {text: ')', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '    const', kind: 'keyword'}, {text: ' res', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' Response', kind: 'type'}, {text: ' =', kind: 'punctuation'}, {text: ' yield', kind: 'keyword'}, {text: ' fetch', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: "'/api/drafts'", kind: 'string'}, {text: ',', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '      method', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: " 'POST'", kind: 'string'}, {text: ',', kind: 'punctuation'}],
    [{text: '      body', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' text', kind: 'plain'}, {text: ',', kind: 'punctuation'}],
    [{text: '    }', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '    if', kind: 'keyword'}, {text: ' (', kind: 'punctuation'}, {text: '!', kind: 'punctuation'}, {text: 'res', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'ok', kind: 'plain'}, {text: ')', kind: 'punctuation'}, {text: ' throw', kind: 'plain'}, {text: ' new', kind: 'keyword'}, {text: ' Error', kind: 'type'}, {text: '(', kind: 'punctuation'}, {text: "'Draft", kind: 'string'}, {text: ' save', kind: 'string'}, {text: " failed'", kind: 'string'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '    setSaved', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'true', kind: 'number'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '  }', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [],
    [{text: '  return', kind: 'keyword'}, {text: ' {', kind: 'punctuation'}, {text: ' saved', kind: 'plain'}, {text: ',', kind: 'punctuation'}, {text: ' save', kind: 'plain'}, {text: ' }', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '}', kind: 'punctuation'}],
  ],
};

export const heroPostWithHeader = {
  snippet: {
    ...heroSnippet,
    lines: [
      ...heroSnippet.lines.slice(0, headerLineIndex),
      headerLine,
      ...heroSnippet.lines.slice(headerLineIndex),
    ],
  } satisfies Snippet,
  marks: {
    [headerLineIndex + 1]: 'removed',
  } satisfies BandMarks,
};
