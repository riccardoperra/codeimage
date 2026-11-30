import {cliPackage} from '~/core/constants';
import {type PackageManager, runPackage} from '~/core/packageManager';
import type {LineMarks, Snippet} from './code';

export type BeatId = 'steps' | 'diff' | 'focus' | 'export';

export type EasingName = 'smooth' | 'snappy' | 'strong' | 'linear';

export type HeaderMode = 'tab' | 'tabs';

export type ExportFormat = 'mp4' | 'gif';

export type Selection = `hold-${number}` | `transition-${number}`;

export type PanelState = {
  readonly header: HeaderMode;
  readonly selected: Selection;
  readonly exporting: boolean;
  readonly format: ExportFormat;
};

export type StoryBeat = {
  readonly id: BeatId;
  readonly label: string;
  readonly caption: string;
  readonly length: number;
};

type StoryTransition = {
  readonly beat: BeatId;
  readonly ms: number;
  readonly easing: EasingName;
};

export type StoryStep = {
  readonly snippet: Snippet;
  readonly holdMs: number;
  readonly marks?: LineMarks;
  readonly enter?: StoryTransition;
};

type PanelCue = {
  readonly beat: BeatId;
  readonly at: number;
  readonly set: Partial<PanelState>;
};

type BeatSpan = readonly [start: number, end: number];

export type AnimateStory = {
  readonly beats: readonly StoryBeat[];
  readonly tail: number;
  readonly morph: BeatSpan;
  readonly firstHold: number;
  readonly steps: readonly StoryStep[];
  readonly initial: PanelState;
  readonly cues: readonly PanelCue[];
  readonly flight: BeatSpan;
  readonly tiles: {
    readonly badge: BeatSpan;
    readonly fade: BeatSpan;
    readonly slide: BeatSpan;
  };
};

export const easingCurves: Readonly<
  Record<EasingName, readonly [number, number, number, number]>
> = {
  smooth: [0.65, 0, 0.35, 1],
  snappy: [0.2, 0, 0, 1],
  strong: [0.77, 0, 0.175, 1],
  linear: [0, 0, 1, 1],
};

const fetchStep: Snippet = {
  name: 'fetch.ts',
  language: 'TypeScript',
  // oxfmt-ignore
  lines: [
    [{text: 'function', kind: 'keyword'}, {text: ' getUser', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'id', kind: 'plain'}, {text: ')', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '  const', kind: 'keyword'}, {text: ' res', kind: 'plain'}, {text: ' =', kind: 'punctuation'}, {text: ' fetch', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: '`/users/${id}`', kind: 'string'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '  return', kind: 'keyword'}, {text: ' res', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'then', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'r', kind: 'plain'}, {text: ' =>', kind: 'punctuation'}, {text: ' r', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'json', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '}', kind: 'punctuation'}],
  ],
};

const awaitStep: Snippet = {
  name: 'await.ts',
  language: 'TypeScript',
  // oxfmt-ignore
  lines: [
    [{text: 'async', kind: 'keyword'}, {text: ' function', kind: 'keyword'}, {text: ' getUser', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'id', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' string', kind: 'type'}, {text: ')', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '  const', kind: 'keyword'}, {text: ' res', kind: 'plain'}, {text: ' =', kind: 'punctuation'}, {text: ' await', kind: 'keyword'}, {text: ' fetch', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: '`/users/${id}`', kind: 'string'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '  return', kind: 'keyword'}, {text: ' res', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'then', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'r', kind: 'plain'}, {text: ' =>', kind: 'punctuation'}, {text: ' r', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'json', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '  return', kind: 'keyword'}, {text: ' res', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'json', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '}', kind: 'punctuation'}],
  ],
};

const typesStep: Snippet = {
  name: 'types.ts',
  language: 'TypeScript',
  // oxfmt-ignore
  lines: [
    [{text: 'async', kind: 'keyword'}, {text: ' function', kind: 'keyword'}, {text: ' getUser', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: 'id', kind: 'property'}, {text: ':', kind: 'punctuation'}, {text: ' string', kind: 'type'}, {text: ')', kind: 'punctuation'}, {text: ':', kind: 'punctuation'}, {text: ' Promise', kind: 'type'}, {text: '<', kind: 'punctuation'}, {text: 'User', kind: 'type'}, {text: '>', kind: 'punctuation'}, {text: ' {', kind: 'punctuation'}],
    [{text: '  const', kind: 'keyword'}, {text: ' res', kind: 'plain'}, {text: ' =', kind: 'punctuation'}, {text: ' await', kind: 'keyword'}, {text: ' fetch', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: '`/users/${id}`', kind: 'string'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '  return', kind: 'keyword'}, {text: ' res', kind: 'plain'}, {text: '.', kind: 'punctuation'}, {text: 'json', kind: 'function'}, {text: '(', kind: 'punctuation'}, {text: ')', kind: 'punctuation'}, {text: ';', kind: 'punctuation'}],
    [{text: '}', kind: 'punctuation'}],
  ],
};

export const animateStory: AnimateStory = {
  beats: [
    {
      id: 'steps',
      label: 'Steps',
      caption: 'Each tab is a step. Set how long each one holds.',
      length: 50,
    },
    {
      id: 'diff',
      label: 'Diff',
      caption:
        'Code that both steps keep slides to its new position. Removed code fades out. New code fades in.',
      length: 80,
    },
    {
      id: 'focus',
      label: 'Focus',
      caption:
        'Marks travel with the steps. Each transition has its own duration and easing.',
      length: 80,
    },
    {
      id: 'export',
      label: 'Export',
      caption:
        'MP4 for social, GIF for a README, from the browser, with a file size estimate before you export.',
      length: 90,
    },
  ],
  tail: 20,
  morph: [0.1, 0.62],
  firstHold: 0.45,
  steps: [
    {snippet: fetchStep, holdMs: 800},
    {
      snippet: awaitStep,
      holdMs: 1200,
      marks: {3: 'removed', 4: 'added'},
      enter: {beat: 'diff', ms: 700, easing: 'smooth'},
    },
    {
      snippet: typesStep,
      holdMs: 1000,
      marks: {1: 'focus'},
      enter: {beat: 'focus', ms: 700, easing: 'snappy'},
    },
  ],
  initial: {
    header: 'tab',
    selected: 'hold-0',
    exporting: false,
    format: 'mp4',
  },
  cues: [
    {beat: 'steps', at: 0.12, set: {header: 'tabs'}},
    {beat: 'diff', at: 0.06, set: {selected: 'transition-1'}},
    {beat: 'diff', at: 0.68, set: {selected: 'hold-1'}},
    {beat: 'focus', at: 0.06, set: {selected: 'transition-2'}},
    {beat: 'focus', at: 0.68, set: {selected: 'hold-2'}},
    {beat: 'export', at: 0.03, set: {exporting: true}},
    {beat: 'export', at: 0.58, set: {format: 'gif'}},
  ],
  flight: [0.08, 0.55],
  tiles: {
    badge: [0.52, 0.62],
    fade: [0.56, 0.64],
    slide: [0.56, 0.86],
  },
};

export const animateCopy = {
  lead: 'Each tab is a step. CodeImage works out what stayed, what went and what is new, and moves each piece of code to its place.',
  description:
    'A scroll scene in four parts. Three tabs of the same getUser function become three steps. Code that two steps share slides to its new place, removed code fades out and new code fades in. The second step marks one line as removed and one as added. The third step adds a return type and focuses that line, so the rest dims. Beside the frame, the Animate panel lists the tabs with how long each one holds, and the transitions with their duration and easing. The frame then becomes an MP4 for social and a GIF for a README.',
  beatsLabel: 'Animate scene',
  cta: 'Animate a snippet',
  cliLabel: 'Two files, one animation.',
  cliCommand: (manager: PackageManager) =>
    `${runPackage(manager, cliPackage)} before.ts after.ts --animate -o change.gif`,
  stillLabel: (index: number, label: string) => `${index} · ${label}`,
  tiles: {mp4: 'For social', gif: 'For your README'},
} as const;

export const animatePanelCopy = {
  header: 'Header',
  headerModes: {
    tab: 'Current tab',
    tabs: 'All tabs',
  } satisfies Record<HeaderMode, string>,
  lines: (count: number) => `${count} lines`,
  addTab: '+ New tab',
  addStep: '+ Step',
  tabNumber: (n: number) => `Tab ${n}`,
  hold: 'Hold (ms)',
  applyAll: 'Apply to all',
  transition: 'Transition (ms)',
  easings: {
    smooth: 'Smooth',
    snappy: 'Snappy',
    strong: 'Strong',
    linear: 'Linear',
  } satisfies Record<EasingName, string>,
  custom: 'Custom',
  playTransition: 'Play transition',
  exportTitle: 'Export animation',
  exportDescription: (format: string) =>
    `${format} animation, rendered on your device.`,
  format: 'Format',
  fps: 'Frame rate',
  fpsValue: (fps: number) => `${fps} fps`,
  outputSize: 'Output size',
  currentSize: 'Current frame',
  scale: 'Scale',
  scaleValue: '2×',
  estimate: 'Estimated size',
  close: 'Close',
  start: (format: string) => `Export ${format}`,
} as const;

export const exportFormats: Readonly<
  Record<ExportFormat, {readonly label: string; readonly fps: number}>
> = {
  mp4: {label: 'MP4', fps: 30},
  gif: {label: 'GIF', fps: 25},
};
