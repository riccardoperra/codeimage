import type {
  EasingName,
  ExportFormat,
  HeaderMode,
  Selection,
} from '~/content/animate';
import type {Animated} from './codeMotion';
import {type Motions, ramp, type Stop, toggle, track} from './motion';
import {cubicBezier, type Segment, type Span, type Timeline} from './timeline';

export type Switch = Animated & {readonly on: boolean};

type StripPart = {
  readonly left: number;
  readonly width: number;
  readonly transition: boolean;
};

export type RowView = {
  readonly segment: Segment;
  readonly current: Switch;
  readonly progress: Animated;
  readonly selected: Switch;
  readonly tool: Switch;
};

export type PopoverView = {
  readonly segment: Segment;
  readonly easing: EasingName;
  readonly open: Switch;
  readonly x: Animated;
  readonly y: Animated;
};

export type PanelView = {
  readonly views: {readonly animate: Switch; readonly export: Switch};
  readonly header: Readonly<Record<HeaderMode, Switch>>;
  readonly format: Readonly<Record<ExportFormat, Switch>>;
  readonly time: Animated;
  readonly playhead: Animated;
  readonly strip: readonly StripPart[];
  readonly rows: readonly RowView[];
  readonly popovers: readonly PopoverView[];
};

const stripGap = 1.2;

const round = (value: number) => Number(value.toFixed(3));

function stripLayout(segments: readonly Segment[]): StripPart[] {
  const totalMs = segments.reduce((sum, segment) => sum + segment.ms, 0);
  const inner = 100 - stripGap * (segments.length - 1);
  let left = 0;
  return segments.map(segment => {
    const width = (inner * segment.ms) / totalMs;
    const part = {
      left: round(left),
      width: round(width),
      transition: segment.key.startsWith('transition'),
    };
    left += width + stripGap;
    return part;
  });
}

function piecewise(
  segments: readonly Segment[],
  value: (index: number, progress: number) => string | number,
): Stop[] {
  return [
    [0, value(0, 0)],
    ...segments.flatMap((segment, index): Stop[] => [
      [segment.run[0], value(index, 0)],
      [segment.run[1], value(index, 1)],
    ]),
    [1, value(segments.length - 1, 1)],
  ];
}

export function buildPanel(timeline: Timeline, motions: Motions): PanelView {
  const {segments, fade} = timeline;
  const switchOf = (spans: readonly Span[], lifted?: string): Switch => ({
    on: spans[0]?.[0] === 0,
    motion: motions.add(
      track({
        opacity: toggle(spans, fade),
        translate: lifted
          ? toggle(spans, fade, '0 0', `0 ${lifted}`)
          : undefined,
      }),
    ),
  });
  const selected = (key: Selection) => timeline.during('selected', key);
  const strip = stripLayout(segments);
  const edge = (index: number) => {
    if (index < 0) return 0;
    if (index >= strip.length - 1) return 100;
    return strip[index].left + strip[index].width + stripGap / 2;
  };
  return {
    views: {
      animate: switchOf(
        timeline.during('exporting', false),
        'calc(var(--cui-space-2) * -1)',
      ),
      export: switchOf(
        timeline.during('exporting', true),
        'var(--cui-space-2)',
      ),
    },
    header: {
      tab: switchOf(timeline.during('header', 'tab')),
      tabs: switchOf(timeline.during('header', 'tabs')),
    },
    format: {
      mp4: switchOf(timeline.during('format', 'mp4')),
      gif: switchOf(timeline.during('format', 'gif')),
    },
    time: {
      motion: motions.add(
        track({
          '--ci-animate-centiseconds': piecewise(segments, (index, progress) =>
            Math.round(
              (segments[index].startMs + segments[index].ms * progress) / 10,
            ),
          ),
        }),
      ),
    },
    playhead: {
      motion: motions.add(
        track({
          translate: piecewise(
            segments,
            (index, progress) =>
              `${round(edge(index - 1) + (edge(index) - edge(index - 1)) * progress)}% 0`,
          ),
        }),
      ),
    },
    strip,
    rows: segments.map(segment => ({
      segment,
      current: switchOf([segment.current]),
      progress: {
        motion: motions.add(track({scale: ramp('0 1', '1 1', segment.run)})),
      },
      selected: switchOf(selected(segment.key)),
      tool: switchOf(selected(segment.key)),
    })),
    popovers: segments.flatMap(segment => {
      const easing = timeline.story.steps[segment.step].enter?.easing;
      if (!segment.key.startsWith('transition') || !easing) return [];
      const spans = selected(segment.key);
      return [
        {
          segment,
          easing,
          open: switchOf(spans, 'calc(var(--cui-space-1) * -1)'),
          x: {
            motion: motions.add(
              track({translate: ramp('0% 0', '100% 0', segment.run)}),
            ),
          },
          y: {
            motion: motions.add(
              track({
                translate: ramp(
                  '0 100%',
                  '0 0%',
                  segment.run,
                  cubicBezier(easing),
                ),
              }),
            ),
          },
        },
      ];
    }),
  };
}
