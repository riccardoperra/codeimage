import type {Span} from './timeline';

export type Value = string | number;

export type Stop = readonly [at: number, value: Value, ease?: string];

export type Track = Readonly<Record<string, readonly Stop[]>>;

export type Motions = {
  add(track: Track | undefined): string | undefined;
  css(): string;
};

const round = (value: number) => Number(value.toFixed(3));

const format = (value: Value) =>
  typeof value === 'number' ? String(round(value)) : value;

const clamp = (at: number) => Math.min(1, Math.max(0, at));

function isStatic(stops: readonly Stop[]) {
  return stops.every(stop => format(stop[1]) === format(stops[0][1]));
}

export function track(
  entries: Readonly<Record<string, readonly Stop[] | undefined>>,
): Track | undefined {
  const moving = Object.entries(entries).filter(
    (entry): entry is [string, readonly Stop[]] =>
      entry[1] !== undefined && !isStatic(entry[1]),
  );
  return moving.length ? Object.fromEntries(moving) : undefined;
}

function prune(stops: readonly Stop[]): Stop[] {
  const sorted = [...stops].sort((a, b) => a[0] - b[0]);
  return sorted.filter((stop, index) => {
    const before = sorted[index - 1];
    const after = sorted[index + 1];
    if (!before || !after) return true;
    const value = format(stop[1]);
    return format(before[1]) !== value || format(after[1]) !== value;
  });
}

export function keyframesBody(value: Track): string {
  const blocks = new Map<
    string,
    {at: number; ease?: string; props: string[]}
  >();
  for (const [property, stops] of Object.entries(value)) {
    for (const [at, stopValue, ease] of prune(stops)) {
      const offset = round(clamp(at) * 100);
      const key = `${offset}|${ease ?? ''}`;
      const block = blocks.get(key) ?? {at: offset, ease, props: []};
      block.props.push(`${property}:${format(stopValue)}`);
      blocks.set(key, block);
    }
  }
  return [...blocks.values()]
    .sort((a, b) => a.at - b.at)
    .map(block => {
      const timing = block.ease
        ? `;animation-timing-function:${block.ease}`
        : '';
      return `${block.at}%{${block.props.join(';')}${timing}}`;
    })
    .join('');
}

export function createMotions(prefix: string): Motions {
  const names = new Map<string, string>();
  return {
    add(value) {
      if (!value) return undefined;
      const body = keyframesBody(value);
      const known = names.get(body);
      if (known) return known;
      const name = `${prefix}${names.size}`;
      names.set(body, name);
      return name;
    },
    css: () =>
      [...names.entries()]
        .map(([body, name]) => `@keyframes ${name}{${body}}`)
        .join(''),
  };
}

export function steps(
  values: readonly Value[],
  windows: readonly (Span | undefined)[],
  eases: readonly (string | undefined)[],
): Stop[] {
  const stops: Stop[] = [[0, values[0]]];
  values.forEach((value, index) => {
    const window = windows[index];
    if (index === 0 || !window) return;
    stops.push(
      [window[0], values[index - 1], eases[index]],
      [window[1], value],
    );
  });
  stops.push([1, values[values.length - 1]]);
  return stops;
}

export function presence(
  values: readonly Value[],
  windows: readonly (Span | undefined)[],
  eases: readonly (string | undefined)[],
): Stop[] {
  const stops: Stop[] = [[0, values[0]]];
  values.forEach((to, index) => {
    const window = windows[index];
    const from = values[index - 1];
    if (index === 0 || !window || from === to) return;
    const [start, end] = window;
    const third = (end - start) * 0.3;
    if (from !== 0 && to !== 0)
      stops.push([start, from, eases[index]], [end, to]);
    else if (to === 0)
      stops.push([start, from, eases[index]], [start + third, 0]);
    else stops.push([end - third, 0, eases[index]], [end, to]);
  });
  stops.push([1, values[values.length - 1]]);
  return stops;
}

export function toggle(
  spans: readonly Span[],
  fade: number,
  on: Value = 1,
  off: Value = 0,
): Stop[] {
  const startsOn = spans[0]?.[0] === 0;
  const stops: Stop[] = [[0, startsOn ? on : off]];
  for (const [start, end] of spans) {
    if (start > 0) stops.push([start, off], [start + fade, on]);
    if (end < 1) stops.push([end, on], [end + fade, off]);
  }
  const endsOn = spans.at(-1)?.[1] === 1;
  stops.push([1, endsOn ? on : off]);
  return stops;
}

export function ramp(
  from: Value,
  to: Value,
  span: Span,
  ease?: string,
): Stop[] {
  return [
    [0, from],
    [span[0], from, ease],
    [span[1], to],
    [1, to],
  ];
}
