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
  name: 'index.tsx',
  language: 'TypeScript',
  // oxfmt-ignore
  lines: [
    [{text: 'import', kind: 'keyword'}, {text: ' Stripe', kind: 'type'}, {text: ' from', kind: 'keyword'}, {text: " 'stripe'", kind: 'string'}, {text: ';', kind: 'punctuation'}],
    [{text: 'import', kind: 'keyword'}, {text: ' {', kind: 'punctuation'}, {text: 'env', kind: 'plain'}, {text: '}', kind: 'punctuation'}, {text: ' from', kind: 'keyword'}, {text: " './env'", kind: 'string'}, {text: ';', kind: 'punctuation'}],
    [],
    [{text: 'const', kind: 'keyword'}, {text: ' stripe', kind: 'plain'}, {text: ' =', kind: 'punctuation'}, {text: ' new', kind: 'keyword'}, {text: ' Stripe', kind: 'type'}, {text: '(', kind: 'punctuation'}, {text: 'env', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'STRIPE_KEY', kind: 'number'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [],
    [{text: 'export', kind: 'keyword'}, {text: ' function', kind: 'keyword'}, {text: ' refund', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'charge', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' string', kind: 'type'}, {text: ')', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '  return', kind: 'keyword'}, {text: ' stripe', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'refunds', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'create', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: '{', kind: 'punctuation'}, {text: 'charge', kind: 'plain'}, {text: '}', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '}', kind: 'punctuation'}],
  ],
};

export const fixDiffSnippet: Snippet = {
  name: 'src/billing.ts',
  language: 'TypeScript',
  // oxfmt-ignore
  lines: [
    [{text: 'import', kind: 'keyword'}, {text: ' Stripe', kind: 'type'}, {text: ' from', kind: 'keyword'}, {text: " 'stripe'", kind: 'string'}, {text: ';', kind: 'punctuation'}],
    [{text: 'import', kind: 'keyword'}, {text: ' {', kind: 'punctuation'}, {text: 'env', kind: 'plain'}, {text: '}', kind: 'punctuation'}, {text: ' from', kind: 'keyword'}, {text: " './env'", kind: 'string'}, {text: ';', kind: 'punctuation'}],
    [],
    [{text: 'const', kind: 'keyword'}, {text: ' stripe', kind: 'plain'}, {text: ' =', kind: 'punctuation'}, {text: ' new', kind: 'keyword'}, {text: ' Stripe', kind: 'type'}, {text: '(', kind: 'punctuation'}, {text: "'sk_live_••••••••••••••••'", kind: 'string'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: 'const', kind: 'keyword'}, {text: ' stripe', kind: 'plain'}, {text: ' =', kind: 'punctuation'}, {text: ' new', kind: 'keyword'}, {text: ' Stripe', kind: 'type'}, {text: '(', kind: 'punctuation'}, {text: 'env', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'STRIPE_KEY', kind: 'number'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [],
    [{text: 'export', kind: 'keyword'}, {text: ' function', kind: 'keyword'}, {text: ' refund', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'charge', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' string', kind: 'type'}, {text: ')', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '  return', kind: 'keyword'}, {text: ' stripe', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'refunds', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'create', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: '{', kind: 'punctuation'}, {text: 'charge', kind: 'plain'}, {text: '}', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '}', kind: 'punctuation'}],
  ],
};

export const fixDiffMarks: BandMarks = {2: 'added', 4: 'removed', 5: 'added'};

export function sourceOf(snippet: Snippet): string {
  return snippet.lines
    .map(line => line.map(token => token.text).join(''))
    .join('\n');
}
