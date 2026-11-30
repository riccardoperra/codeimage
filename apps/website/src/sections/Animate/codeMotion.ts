import {lineHeight} from '~/components/CodeWindow/metrics';
import {
  buildScene,
  placementAt,
  type Placement,
} from '~/components/CodeWindow/scene';
import type {BandMark, TokenKind} from '~/content/code';
import {
  type Motions,
  presence,
  steps,
  type Stop,
  track,
  type Value,
} from './motion';
import {type StageGeometry, windowPose} from './geometry';
import type {Timeline} from './timeline';

export type Animated = {readonly motion?: string};

export type Posed<T> = Animated & {readonly at: readonly T[]};

type TokenView = Posed<{
  readonly translate: string;
  readonly opacity: Value;
}> & {
  readonly key: number;
  readonly text: string;
  readonly kind: TokenKind;
};

type LineView = Posed<Value> & {readonly line: number};

type BandView = Posed<Value> & {
  readonly line: number;
  readonly mark: BandMark;
};

type NameView = Posed<Value> & {readonly name: string};

export type CodeView = {
  readonly tokens: readonly TokenView[];
  readonly lines: readonly LineView[];
  readonly bands: readonly BandView[];
  readonly names: readonly NameView[];
  readonly box: Posed<string>;
  readonly body: Posed<string>;
  readonly shade: Posed<string>;
  readonly tabOn: Posed<string>;
};

const dimmed = 'var(--ci-mark-dimmed-opacity)';

const round = (value: number) => Number(value.toFixed(3));

const translateOf = (placement: Placement) =>
  `${placement.column}ch ${round(placement.line * lineHeight)}em`;

function focusedLines(timeline: Timeline) {
  return timeline.story.steps.map(step => {
    const lines = Object.entries(step.marks ?? {})
      .filter(([, mark]) => mark === 'focus')
      .map(([line]) => Number(line) - 1);
    return lines.length ? new Set(lines) : undefined;
  });
}

export function buildCode(
  timeline: Timeline,
  geometry: StageGeometry,
  motions: Motions,
): CodeView {
  const {windows, eases, story} = timeline;
  const stepIndexes = story.steps.map((_, index) => index);
  const focus = focusedLines(timeline);
  const shown = (step: number, line: number): Value =>
    focus[step]?.has(line) === false ? dimmed : 1;
  const fade = (values: readonly Value[]) => presence(values, windows, eases);
  const along = (values: readonly Value[]) => steps(values, windows, eases);
  const posed = <T extends Value>(
    at: readonly T[],
    property: string,
    stops: (values: readonly T[]) => Stop[],
  ) => ({at, motion: motions.add(track({[property]: stops(at)}))});
  const only = (index: number) =>
    stepIndexes.map(step => (step === index ? 1 : 0));

  const scene = buildScene(story.steps.map(step => step.snippet));
  const tokens = scene.tokens.map(token => {
    const at = stepIndexes.map(step => {
      const own = token.placements[step];
      return {
        translate: translateOf(placementAt(token, step)),
        opacity: own ? shown(step, own.line) : 0,
      };
    });
    return {
      key: token.key,
      text: token.text,
      kind: token.kind,
      at,
      motion: motions.add(
        track({
          translate: along(at.map(pose => pose.translate)),
          opacity: fade(at.map(pose => pose.opacity)),
        }),
      ),
    };
  });

  const lines = Array.from({length: geometry.max.rows}, (_, line) => ({
    line,
    ...posed(
      story.steps.map((step, index) =>
        line < step.snippet.lines.length ? shown(index, line) : 0,
      ),
      'opacity',
      fade,
    ),
  }));

  const bands = story.steps.flatMap((step, index) =>
    Object.entries(step.marks ?? {}).flatMap(([line, mark]) =>
      mark && mark !== 'focus'
        ? [
            {
              line: Number(line) - 1,
              mark,
              ...posed(only(index), 'opacity', fade),
            },
          ]
        : [],
    ),
  );

  const names = story.steps.map((step, index) => ({
    name: step.snippet.name,
    ...posed(only(index), 'opacity', along),
  }));

  const poses = geometry.sizes.map(size => windowPose(geometry, size));
  return {
    tokens,
    lines,
    bands,
    names,
    box: posed(
      poses.map(pose => pose.offset),
      'translate',
      along,
    ),
    body: posed(
      poses.map(pose => pose.clip),
      'clip-path',
      along,
    ),
    shade: posed(
      poses.map(pose => pose.shade),
      'scale',
      along,
    ),
    tabOn: posed(
      stepIndexes.map(index => `${index * 100}% 0`),
      'translate',
      along,
    ),
  };
}
