import type {AgentMode} from '~/content/agents';
import type {BandMarks, Snippet, WindowStyle} from '~/content/code';
import type {SocialSizeId} from '~/content/sizes';
import type {EditorThemeId} from '~/content/themes';

export type ImageState = {
  readonly snippet: Snippet;
  readonly theme: EditorThemeId;
  readonly windowStyle: WindowStyle;
  readonly marks?: BandMarks;
  readonly size?: SocialSizeId;
};

export type SavedFile = {
  readonly format: 'PNG';
  readonly size: SocialSizeId;
  readonly name?: string;
  readonly ms?: number;
};

export type DemoState = {
  readonly image: ImageState | null;
  readonly file: SavedFile | null;
};

export type Effect = (state: DemoState) => DemoState;

export type ExportTargetId =
  | 'x-landscape'
  | 'square'
  | 'linkedin-portrait'
  | 'open-graph';

type ToolArgs = {
  readonly set_code: {readonly code: string; readonly language?: string};
  readonly apply_theme: {readonly theme: string};
  readonly set_controls: {readonly frame_aspect_ratio?: ExportTargetId};
  readonly export_image: {
    readonly format?: 'png' | 'jpeg' | 'svg';
    readonly scale?: 1 | 2 | 3 | 6;
    readonly delivery?: 'download' | 'clipboard' | 'new_tab';
  };
};

export type ToolName = keyof ToolArgs;

export type ToolCall = {
  [Name in ToolName]: {readonly tool: Name; readonly args: ToolArgs[Name]};
}[ToolName];

export type StepTiming = {readonly run: number; readonly rest: number};

export type Step = StepTiming & {readonly effect: Effect} & (
    | {readonly kind: 'tool'; readonly call: ToolCall}
    | {readonly kind: 'thinking'}
    | {readonly kind: 'skill'; readonly name: string}
    | {readonly kind: 'command'; readonly command: string}
    | {
        readonly kind: 'output';
        readonly stream: 'stdout' | 'stderr';
        readonly text: string;
        readonly highlight?: string;
      }
    | {readonly kind: 'exit'; readonly code: 0 | 1 | 2}
  );

export type Script = {
  readonly mode: AgentMode;
  readonly leadIn: number;
  readonly revealAt: number;
  readonly initial: DemoState;
  readonly steps: readonly Step[];
};

export type Timeline = Script & {
  readonly frames: readonly DemoState[];
  readonly snippets: readonly Snippet[];
};

export type RowStatus = 'hidden' | 'pending' | 'running' | 'done';

export type Cursor = {readonly index: number; readonly settled: boolean};

const withImage =
  (change: (image: ImageState) => ImageState): Effect =>
  state =>
    state.image ? {...state, image: change(state.image)} : state;

export const effects = {
  setCode: (snippet: Snippet) =>
    withImage(image => ({...image, snippet, marks: undefined})),
  applyTheme: (theme: EditorThemeId) => withImage(image => ({...image, theme})),
  setSize: (size: SocialSizeId) => withImage(image => ({...image, size})),
  save:
    (file: SavedFile): Effect =>
    state => ({...state, file}),
  render:
    (image: ImageState): Effect =>
    state => ({...state, image}),
  none: (state: DemoState) => state,
} as const;

export function compose(...steps: readonly Effect[]): Effect {
  return state => steps.reduce((current, effect) => effect(current), state);
}

export function buildTimeline(script: Script): Timeline {
  const frames = script.steps.reduce<DemoState[]>(
    (states, step) => [...states, step.effect(states[states.length - 1])],
    [script.initial],
  );
  const snippets = [
    ...new Set(
      frames.flatMap(frame => (frame.image ? [frame.image.snippet] : [])),
    ),
  ];
  return {...script, frames, snippets};
}

export function runtime(timeline: Timeline): number {
  return timeline.steps.reduce(
    (total, step, index) =>
      total + step.run + (index < timeline.steps.length - 1 ? step.rest : 0),
    timeline.leadIn,
  );
}

export type Progress = {
  readonly cursor: Cursor;
  readonly reached: number;
  readonly last: number;
};

export function rowStatus(
  step: Step,
  row: number,
  {cursor, reached, last}: Progress,
): RowStatus {
  if (row > reached) return 'hidden';
  if (step.kind === 'command') {
    return cursor.index === last && cursor.settled ? 'done' : 'running';
  }
  if (row > cursor.index) return 'pending';
  if (row === cursor.index && !cursor.settled) return 'running';
  return 'done';
}

const previewLength = 30;

function previewValue(value: unknown) {
  if (typeof value !== 'string') return value;
  const [first] = value.split('\n');
  return first.length > previewLength || first !== value
    ? `${first.slice(0, previewLength)}…`
    : value;
}

export function argsPreview(call: ToolCall): string {
  const entries = Object.entries(call.args).map(([key, value]) => [
    key,
    previewValue(value),
  ]);
  return JSON.stringify(Object.fromEntries(entries));
}
