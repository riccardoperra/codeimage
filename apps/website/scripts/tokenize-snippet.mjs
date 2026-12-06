import {readFileSync} from 'node:fs';
import {parseArgs} from 'node:util';

const KEYWORDS = new Set([
  'import',
  'from',
  'export',
  'default',
  'function',
  'const',
  'let',
  'var',
  'return',
  'async',
  'await',
  'yield',
  'new',
  'if',
  'else',
  'type',
  'interface',
  'extends',
  'as',
  'of',
  'in',
  'typeof',
  'class',
  'for',
  'def',
  'elif',
  'while',
]);
const LITERALS = new Set([
  'true',
  'false',
  'null',
  'undefined',
  'this',
  'None',
  'True',
  'False',
]);
const TYPE_WORDS = new Set([
  'string',
  'number',
  'boolean',
  'void',
  'int',
  'str',
]);

function identifierKind(word, after, state) {
  if (state.inTag && after[0] === '=') return 'attribute';
  if (KEYWORDS.has(word)) return 'keyword';
  if (LITERALS.has(word)) return 'number';
  if (TYPE_WORDS.has(word) || state.previousWord === 'new') return 'type';
  if (/^[A-Z][A-Z0-9_]+$/.test(word)) return 'number';
  if (
    /^\s*\(/.test(after) ||
    /^\s*=\s*(?:\([^)]*\)|[A-Za-z_$][\w$]*)\s*=>/.test(after)
  )
    return 'function';
  if (/^[A-Z]/.test(word)) return 'type';
  if (/^\??:(?!:)/.test(after)) return 'property';
  return 'plain';
}

const RULES = [
  {
    when: state => state.text,
    pattern: /^[^<{]+/,
    emit: match => [['plain', match[0]]],
  },
  {pattern: /^\/\/[^\n]*/, emit: match => [['comment', match[0]]]},
  {
    pattern: /^('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`)/,
    emit: match => [['string', match[0]]],
  },
  {
    pattern: /^\/(?![/*\s])(?:[^/\\\n]|\\.)+\/[gimsuy]*/,
    when: (state, before) => /[=(,:]\s*$/.test(before),
    emit: match => [['string', match[0]]],
  },
  {
    pattern: /^<(\/?)([A-Za-z][\w.]*)(?=[\s>/])/,
    when: (state, before) => !/[\w)\]]\s*$/.test(before),
    emit: (match, state) => {
      state.inTag = true;
      state.closing = Boolean(match[1]);
      state.text = false;
      return [
        ['punctuation', `<${match[1]}`],
        [/^[A-Z]/.test(match[2]) ? 'type' : 'tag', match[2]],
      ];
    },
  },
  {
    pattern: /^\/?>/,
    when: state => state.inTag,
    emit: (match, state) => {
      state.inTag = false;
      if (match[0] === '>') state.depth += state.closing ? -1 : 1;
      state.text = state.depth > 0;
      return [['punctuation', match[0]]];
    },
  },
  {pattern: /^\d+(?:\.\d+)?/, emit: match => [['number', match[0]]]},
  {
    pattern: /^[A-Za-z_$][\w$]*/,
    emit: (match, state, rest) => {
      const kind = identifierKind(match[0], rest.slice(match[0].length), state);
      state.previousWord = match[0];
      return [[kind, match[0]]];
    },
  },
  {
    pattern: /^\{/,
    emit: (match, state) => {
      state.braces.push(state.text);
      state.text = false;
      return [['punctuation', '{']];
    },
  },
  {
    pattern: /^\}/,
    emit: (match, state) => {
      state.text = Boolean(state.braces.pop());
      return [['punctuation', '}']];
    },
  },
  {pattern: /^\s+/, emit: match => [['plain', match[0]]]},
  {
    pattern: /^(=>|->|===|!==|==|&&|\|\||\?\?|[-+*/%=<>!?:.,;()[\]&|^~])/,
    emit: match => [['punctuation', match[0]]],
  },
  {pattern: /^[\s\S]/, emit: match => [['plain', match[0]]]},
];

export function tokenize(source) {
  const state = {
    depth: 0,
    inTag: false,
    closing: false,
    text: false,
    previousWord: '',
    braces: [],
  };
  const tokens = [];
  let index = 0;
  while (index < source.length) {
    const rest = source.slice(index);
    const before = source.slice(0, index);
    for (const rule of RULES) {
      const match = rest.match(rule.pattern);
      if (!match || (rule.when && !rule.when(state, before))) continue;
      tokens.push(...rule.emit(match, state, rest));
      index += match[0].length;
      break;
    }
  }
  return tokens;
}

export function toLines(source) {
  const lines = [[]];
  let pending = '';
  for (const [kind, text] of tokenize(source)) {
    text.split('\n').forEach((part, partIndex) => {
      if (partIndex > 0) {
        lines.push([]);
        pending = '';
      }
      for (const [piece] of part.matchAll(/\s+|\S+/g)) {
        if (/^\s+$/.test(piece)) {
          pending += piece;
          continue;
        }
        lines[lines.length - 1].push({text: pending + piece, kind});
        pending = '';
      }
    });
  }
  return lines;
}

function quote(text) {
  const escaped = text.replaceAll('\\', '\\\\');
  if (text.includes("'") && !text.includes('"')) return `"${escaped}"`;
  return `'${escaped.replaceAll("'", "\\'")}'`;
}

export function snippetSource({exportName, name, language, source}) {
  const lines = toLines(source.replace(/\n$/, '')).map(
    line =>
      `    [${line.map(token => `{text: ${quote(token.text)}, kind: '${token.kind}'}`).join(', ')}],`,
  );
  return [
    `export const ${exportName}: Snippet = {`,
    `  name: ${quote(name)},`,
    `  language: ${quote(language)},`,
    '  // oxfmt-ignore',
    '  lines: [',
    ...lines,
    '  ],',
    '};',
  ].join('\n');
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const {values, positionals} = parseArgs({
    allowPositionals: true,
    options: {
      export: {type: 'string'},
      name: {type: 'string'},
      language: {type: 'string', default: 'TypeScript'},
    },
  });
  if (!values.export || !values.name || positionals.length !== 1) {
    console.error(
      'Usage: node scripts/tokenize-snippet.mjs --export heroSnippet --name snippet.tsx [--language TypeScript] <file>',
    );
    process.exit(2);
  }
  const source = readFileSync(positionals[0], 'utf8');
  console.log(
    snippetSource({
      exportName: values.export,
      name: values.name,
      language: values.language,
      source,
    }),
  );
}
