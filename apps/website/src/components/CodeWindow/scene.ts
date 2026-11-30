import type {Snippet, TokenKind} from '~/content/code';

export type Placement = {readonly line: number; readonly column: number};

export type SceneToken = {
  readonly key: number;
  readonly text: string;
  readonly kind: TokenKind;
  readonly placements: readonly (Placement | null)[];
};

export type Scene = {
  readonly steps: readonly Snippet[];
  readonly tokens: readonly SceneToken[];
  readonly lineCount: number;
};

type Word = {
  readonly text: string;
  readonly kind: TokenKind;
  readonly column: number;
};

type Pair = readonly [number, number];

function words(snippet: Snippet): Word[][] {
  return snippet.lines.map(line => {
    const result: Word[] = [];
    let column = 0;
    for (const token of line) {
      for (const match of token.text.matchAll(/\S+/g)) {
        result.push({
          text: match[0],
          kind: token.kind,
          column: column + match.index,
        });
      }
      column += token.text.length;
    }
    return result;
  });
}

function longestCommonPairs<T>(
  a: readonly T[],
  b: readonly T[],
  equal: (x: T, y: T) => boolean,
): Pair[] {
  const table = Array.from(
    {length: a.length + 1},
    () => new Uint16Array(b.length + 1),
  );
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      table[i][j] = equal(a[i], b[j])
        ? table[i + 1][j + 1] + 1
        : Math.max(table[i + 1][j], table[i][j + 1]);
    }
  }
  const pairs: Pair[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (equal(a[i], b[j])) pairs.push([i++, j++]);
    else if (table[i + 1][j] >= table[i][j + 1]) i++;
    else j++;
  }
  return pairs;
}

const sameText = (x: Word, y: Word) => x.text === y.text;

function matchLines(from: Word[][], to: Word[][]): Map<string, string> {
  const links = new Map<string, string>();
  const link = (i: number, j: number, pairs: readonly Pair[]) => {
    for (const [k, m] of pairs) links.set(`${j}:${m}`, `${i}:${k}`);
  };
  const matchGap = (i0: number, i1: number, j0: number, j1: number) => {
    let start = j0;
    for (let i = i0; i < i1; i++) {
      let best = -1;
      let bestScore = 0;
      let bestPairs: Pair[] = [];
      for (let j = start; j < j1; j++) {
        const pairs = longestCommonPairs(from[i], to[j], sameText);
        const score = pairs.length / Math.max(from[i].length, to[j].length, 1);
        if (score > bestScore) [best, bestScore, bestPairs] = [j, score, pairs];
      }
      if (best < 0 || bestScore < 0.5) continue;
      link(i, best, bestPairs);
      start = best + 1;
    }
  };
  const key = (line: Word[]) => line.map(word => word.text).join(' ');
  let i0 = 0;
  let j0 = 0;
  for (const [i, j] of longestCommonPairs(
    from.map(key),
    to.map(key),
    (x, y) => x === y,
  )) {
    matchGap(i0, i, j0, j);
    link(
      i,
      j,
      from[i].map((_, k) => [k, k] as const),
    );
    i0 = i + 1;
    j0 = j + 1;
  }
  matchGap(i0, from.length, j0, to.length);
  return links;
}

type Draft = {
  key: number;
  text: string;
  kind: TokenKind;
  placements: (Placement | null)[];
};

export function buildScene(steps: readonly Snippet[]): Scene {
  const tokens: Draft[] = [];
  let previous = new Map<string, Draft>();
  let previousWords: Word[][] = [];
  steps.forEach((snippet, step) => {
    const current = words(snippet);
    const links =
      step === 0
        ? new Map<string, string>()
        : matchLines(previousWords, current);
    const placed = new Map<string, Draft>();
    current.forEach((line, j) =>
      line.forEach((word, m) => {
        const from = links.get(`${j}:${m}`);
        const kept = from === undefined ? undefined : previous.get(from);
        const draft = kept ?? {
          key: tokens.length,
          text: word.text,
          kind: word.kind,
          placements: steps.map((): Placement | null => null),
        };
        if (!kept) tokens.push(draft);
        draft.placements[step] = {line: j, column: word.column};
        placed.set(`${j}:${m}`, draft);
      }),
    );
    previous = placed;
    previousWords = current;
  });
  return {
    steps,
    tokens,
    lineCount: Math.max(0, ...steps.map(snippet => snippet.lines.length)),
  };
}

export function placementAt(token: SceneToken, step: number): Placement {
  const own = token.placements[step];
  if (own) return own;
  for (let distance = 1; distance < token.placements.length; distance++) {
    const near =
      token.placements[step - distance] ?? token.placements[step + distance];
    if (near) return near;
  }
  return {line: 0, column: 0};
}
