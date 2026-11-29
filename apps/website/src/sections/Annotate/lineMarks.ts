import {markModes, type MarkMode} from '~/content/annotate';
import type {BandMark, BandMarks, LineMark, LineMarks} from '~/content/code';

export type LineMarksState = {
  readonly mode: MarkMode;
  readonly marks: Readonly<Record<MarkMode, LineMarks>>;
};

function presets(): Record<MarkMode, LineMarks> {
  return {
    diff: {...markModes.diff.preset},
    highlight: {...markModes.highlight.preset},
    focus: {...markModes.focus.preset},
  };
}

export function initialLineMarks(): LineMarksState {
  return {mode: 'diff', marks: presets()};
}

export function withMode(
  state: LineMarksState,
  mode: MarkMode,
): LineMarksState {
  return {...state, mode};
}

export function resetMarks(state: LineMarksState): LineMarksState {
  return {...state, marks: presets()};
}

export function currentMarks(state: LineMarksState): LineMarks {
  return state.marks[state.mode];
}

export function cycleMark(state: LineMarksState, line: number): LineMarksState {
  const marks = currentMarks(state);
  const cycle: readonly (LineMark | undefined)[] = [
    undefined,
    ...markModes[state.mode].cycle,
  ];
  const next = cycle[(cycle.indexOf(marks[line]) + 1) % cycle.length];
  const updated: Partial<Record<number, LineMark>> = {...marks};
  if (next) updated[line] = next;
  else delete updated[line];
  return {...state, marks: {...state.marks, [state.mode]: updated}};
}

export type DrawnMarks = {
  readonly bands: BandMarks;
  readonly focus: readonly number[];
};

export function drawnMarks(marks: LineMarks): DrawnMarks {
  const bands: Partial<Record<number, BandMark>> = {};
  const focus: number[] = [];
  for (const [line, mark] of Object.entries(marks)) {
    if (mark === 'focus') focus.push(Number(line));
    else if (mark) bands[Number(line)] = mark;
  }
  return {bands, focus};
}
