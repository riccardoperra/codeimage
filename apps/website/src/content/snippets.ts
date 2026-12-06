import type {BandMarks, CodeLine, Snippet} from './code';

const openReviewIndex = 13;
const openReviewLine: CodeLine = [
  {text: '      draft', kind: 'plain'},
  {text: '.', kind: 'punctuation'},
  {text: 'open', kind: 'plain'},
  {text: ' =', kind: 'punctuation'},
  {text: ' matches', kind: 'plain'},
  {text: '.', kind: 'punctuation'},
  {text: 'length', kind: 'plain'},
  {text: ' >', kind: 'punctuation'},
  {text: ' 0', kind: 'number'},
  {text: ';', kind: 'punctuation'},
];

export const heroSnippet: Snippet = {
  name: 'review.ts',
  language: 'TypeScript',
  // oxfmt-ignore
  lines: [
    [{text: 'import', kind: 'keyword'}, {text: ' {', kind: 'punctuation'}, {text: ' action', kind: 'plain'}, {text: ',', kind: 'punctuation'}, {text: ' createStore', kind: 'plain'}, {text: ' }', kind: 'punctuation'}, {text: ' from', kind: 'keyword'}, {text: " 'solid-js'", kind: 'string'}, {text: ';', kind: 'punctuation'}],
    [{text: 'import', kind: 'keyword'}, {text: ' {', kind: 'punctuation'}, {text: ' scanSecrets', kind: 'plain'}, {text: ',', kind: 'punctuation'}, {text: ' type', kind: 'keyword'}, {text: ' Match', kind: 'type'}, {text: ' }', kind: 'punctuation'}, {text: ' from', kind: 'keyword'}, {text: " './scanner'", kind: 'string'}, {text: ';', kind: 'punctuation'}],
    [],
    [{text: 'export', kind: 'keyword'}, {text: ' function', kind: 'keyword'}, {text: ' createSecretReview', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '  const', kind: 'keyword'}, {text: ' [', kind: 'punctuation'}, {text: 'review', kind: 'plain'}, {text: ',', kind: 'punctuation'}, {text: ' setReview', kind: 'plain'}, {text: ']', kind: 'punctuation'}, {text: ' =', kind: 'punctuation'}, {text: ' createStore', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: '{', kind: 'punctuation'}],
    [{text: '    matches', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' [', kind: 'punctuation'}, {text: ']', kind: 'punctuation'}, {text: ' as', kind: 'keyword'}, {text: ' Match', kind: 'type'}, {text: '[', kind: 'punctuation'}, {text: ']', kind: 'punctuation'}, {text: ',', kind: 'punctuation'}],
    [{text: '    open', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' false', kind: 'number'}, {text: ',', kind: 'punctuation'}],
    [{text: '  }', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [],
    [{text: '  const', kind: 'keyword'}, {text: ' scan', kind: 'plain'}, {text: ' =', kind: 'punctuation'}, {text: ' action', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'function', kind: 'keyword'}, {text: '*', kind: 'punctuation'}, {text: ' (', kind: 'punctuation'}, {text: 'code', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' string', kind: 'type'}, {text: ')', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '    const', kind: 'keyword'}, {text: ' matches', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' Match', kind: 'type'}, {text: '[', kind: 'punctuation'}, {text: ']', kind: 'punctuation'}, {text: ' =', kind: 'punctuation'}, {text: ' yield', kind: 'keyword'}, {text: ' scanSecrets', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'code', kind: 'plain'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '    setReview', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'draft', kind: 'plain'}, {text: ' =>', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '      draft', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'matches', kind: 'plain'}, {text: ' =', kind: 'punctuation'}, {text: ' matches', kind: 'plain'}, {text: ';', kind: 'punctuation'}],
    [{text: '    }', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '  }', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [],
    [{text: '  return', kind: 'keyword'}, {text: ' {', kind: 'punctuation'}, {text: ' review', kind: 'plain'}, {text: ',', kind: 'punctuation'}, {text: ' setReview', kind: 'plain'}, {text: ',', kind: 'punctuation'}, {text: ' scan', kind: 'plain'}, {text: ' }', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '}', kind: 'punctuation'}],
  ],
};

export const heroReviewStep = {
  snippet: {
    ...heroSnippet,
    lines: [
      ...heroSnippet.lines.slice(0, openReviewIndex),
      openReviewLine,
      ...heroSnippet.lines.slice(openReviewIndex),
    ],
  } satisfies Snippet,
  marks: {
    [openReviewIndex + 1]: 'added',
  } satisfies BandMarks,
};
