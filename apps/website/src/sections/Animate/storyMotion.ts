import type {StoryBeat} from '~/content/animate';
import type {Animated} from './codeMotion';
import {type Motions, ramp, toggle, track} from './motion';
import type {Switch} from './panelMotion';
import type {StageGeometry} from './geometry';
import {cubicBezier, type Span, type Timeline} from './timeline';

export type BeatView = {
  readonly beat: StoryBeat;
  readonly index: number;
  readonly endMs: number;
  readonly caption: Switch;
  readonly label: Animated;
  readonly fill: Animated;
};

export type ExportStageView = {
  readonly flyer: Animated;
  readonly firstLabel: Animated;
  readonly badge: Animated;
  readonly second: Animated;
};

export function buildBeats(timeline: Timeline, motions: Motions): BeatView[] {
  const beats = timeline.story.beats;
  return beats.map((beat, index) => {
    const [start, end] = timeline.beat(beat.id);
    const shown: Span = [
      index === 0 ? 0 : start,
      index === beats.length - 1 ? 1 : end,
    ];
    return {
      beat,
      index,
      endMs: timeline.beatEnds[index],
      caption: {
        on: index === 0,
        motion: motions.add(track({opacity: toggle([shown], timeline.fade)})),
      },
      label: {
        motion: motions.add(
          track({
            color: toggle(
              [[start, end]],
              timeline.fade,
              'var(--cui-text-default)',
              'var(--cui-text-hint)',
            ),
          }),
        ),
      },
      fill: {
        motion: motions.add(track({scale: ramp('0 1', '1 1', [start, end])})),
      },
    };
  });
}

export function buildExportStage(
  timeline: Timeline,
  geometry: StageGeometry,
  motions: Motions,
): ExportStageView {
  const {tiles, flight} = timeline.story;
  const easeOut = cubicBezier('snappy');
  const exportBeat = timeline.story.beats.at(-1)?.id ?? 'export';
  const span = (fractions: readonly [number, number]): Span => [
    timeline.at(exportBeat, fractions[0]),
    timeline.at(exportBeat, fractions[1]),
  ];
  const rise = (fractions: readonly [number, number]) =>
    track({
      opacity: ramp(0, 1, span(fractions), easeOut),
      translate: ramp('0 0.4em', '0 0', span(fractions), easeOut),
    });
  const round = (value: number) => Number(value.toFixed(3));
  const behind = round(
    geometry.tile.scale * geometry.frame.width + geometry.tile.gap,
  );
  return {
    flyer: {
      motion: motions.add(
        track({
          transform: ramp(
            'none',
            geometry.flight,
            span(flight),
            cubicBezier('strong'),
          ),
        }),
      ),
    },
    firstLabel: {motion: motions.add(rise(tiles.label))},
    badge: {
      motion: motions.add(
        track({opacity: ramp(0, 1, span(tiles.badge), easeOut)}),
      ),
    },
    second: {
      motion: motions.add(
        track({
          opacity: ramp(0, 1, span(tiles.fade), easeOut),
          transform: ramp(
            `translateX(${-behind}em) scale(0.96)`,
            'none',
            span(tiles.slide),
            easeOut,
          ),
        }),
      ),
    },
  };
}
