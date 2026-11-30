import {
  type AnimateStory,
  type BeatId,
  type EasingName,
  easingCurves,
  type PanelState,
  type Selection,
} from '~/content/animate';

export type Span = readonly [start: number, end: number];

export type Segment = {
  readonly key: Selection;
  readonly step: number;
  readonly ms: number;
  readonly startMs: number;
  readonly run: Span;
  readonly current: Span;
};

export type Timeline = {
  readonly story: AnimateStory;
  readonly total: number;
  readonly durationMs: number;
  readonly fade: number;
  readonly windows: readonly (Span | undefined)[];
  readonly eases: readonly (string | undefined)[];
  readonly segments: readonly Segment[];
  readonly totalMs: number;
  readonly beatEnds: readonly number[];
  readonly final: PanelState;
  at(beat: BeatId, fraction: number): number;
  beat(beat: BeatId): Span;
  during<K extends keyof PanelState>(key: K, value: PanelState[K]): Span[];
};

const fadeUnits = 5;

export function cubicBezier(easing: EasingName): string {
  return `cubic-bezier(${easingCurves[easing].join(',')})`;
}

function beatStarts(story: AnimateStory) {
  const starts = new Map<BeatId, number>();
  story.beats.reduce((start, beat) => {
    starts.set(beat.id, start);
    return start + beat.length;
  }, 0);
  return starts;
}

function stateIntervals(
  story: AnimateStory,
  at: (beat: BeatId, fraction: number) => number,
) {
  const cues = story.cues
    .map(cue => ({at: at(cue.beat, cue.at), set: cue.set}))
    .sort((a, b) => a.at - b.at);
  let state = story.initial;
  const changes = [{at: 0, state}];
  for (const cue of cues) {
    state = {...state, ...cue.set};
    changes.push({at: cue.at, state});
  }
  return changes.map((change, index) => ({
    state: change.state,
    span: [change.at, changes[index + 1]?.at ?? 1] as const,
  }));
}

function mergeSpans(spans: readonly Span[]): Span[] {
  const merged: Span[] = [];
  for (const span of spans) {
    const last = merged.at(-1);
    if (last && last[1] === span[0])
      merged[merged.length - 1] = [last[0], span[1]];
    else merged.push(span);
  }
  return merged;
}

function transportSegments(
  story: AnimateStory,
  at: (beat: BeatId, fraction: number) => number,
  windows: readonly (Span | undefined)[],
): Segment[] {
  const firstBeat = story.beats[0].id;
  const parts = story.steps.flatMap((step, index) => {
    const window = windows[index];
    const holdStart = window ? window[1] : at(firstBeat, story.firstHold);
    const holdBeat = step.enter?.beat ?? firstBeat;
    const hold = {
      key: `hold-${index}` as const,
      step: index,
      ms: step.holdMs,
      run: [holdStart, at(holdBeat, 1)] as const,
    };
    return window && step.enter
      ? [
          {
            key: `transition-${index}` as const,
            step: index,
            ms: step.enter.ms,
            run: window,
          },
          hold,
        ]
      : [hold];
  });
  let startMs = 0;
  return parts.map((part, index) => {
    const segment = {
      ...part,
      startMs,
      current: [
        index === 0 ? 0 : part.run[0],
        parts[index + 1]?.run[0] ?? 1,
      ] as const,
    };
    startMs += part.ms;
    return segment;
  });
}

export function createTimeline(story: AnimateStory): Timeline {
  const starts = beatStarts(story);
  const total =
    story.beats.reduce((sum, beat) => sum + beat.length, 0) + story.tail;
  const lengthOf = (id: BeatId) =>
    story.beats.find(beat => beat.id === id)?.length ?? 0;
  const at = (beat: BeatId, fraction: number) =>
    ((starts.get(beat) ?? 0) + fraction * lengthOf(beat)) / total;
  const windows = story.steps.map(step =>
    step.enter
      ? ([
          at(step.enter.beat, story.morph[0]),
          at(step.enter.beat, story.morph[1]),
        ] as const)
      : undefined,
  );
  const firstMorph = story.steps.find(step => step.enter)?.enter;
  const morphUnits =
    (story.morph[1] - story.morph[0]) *
    (firstMorph ? lengthOf(firstMorph.beat) : total);
  const msPerUnit = firstMorph ? firstMorph.ms / morphUnits : 12;
  const intervals = stateIntervals(story, at);
  const segments = transportSegments(story, at, windows);
  const durationMs = Math.round(total * msPerUnit);
  return {
    story,
    total,
    durationMs,
    fade: fadeUnits / total,
    windows,
    eases: story.steps.map(step =>
      step.enter ? cubicBezier(step.enter.easing) : undefined,
    ),
    segments,
    totalMs: segments.reduce((sum, segment) => sum + segment.ms, 0),
    beatEnds: story.beats.map(beat => Math.round(at(beat.id, 1) * durationMs)),
    final: intervals.at(-1)?.state ?? story.initial,
    at,
    beat: id => [at(id, 0), at(id, 1)],
    during: (key, value) =>
      mergeSpans(
        intervals
          .filter(interval => interval.state[key] === value)
          .map(interval => interval.span),
      ),
  };
}
