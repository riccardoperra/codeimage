import {
  lineHeight,
  snippetColumns,
  windowMetrics,
} from '~/components/CodeWindow/metrics';
import type {StoryStep} from '~/content/animate';

type WindowSize = {
  readonly columns: number;
  readonly rows: number;
  readonly width: number;
  readonly height: number;
};

export type StageGeometry = {
  readonly sizes: readonly WindowSize[];
  readonly max: WindowSize;
  readonly frame: {readonly width: number; readonly height: number};
  readonly tile: {
    readonly scale: number;
    readonly gap: number;
    readonly label: number;
    readonly top: number;
    readonly firstLeft: number;
    readonly secondLeft: number;
  };
  readonly flight: string;
};

const framePadding = {x: 3.8, y: 3.4};
const tileGap = 1.2;
const tileLabel = 2.6;

const round = (value: number) => Number(value.toFixed(3));

function windowSize(step: StoryStep): WindowSize {
  const metrics = windowMetrics(step.snippet, 'editor', {
    lineNumbers: true,
    statusBar: false,
  });
  return {
    columns: snippetColumns(step.snippet),
    rows: step.snippet.lines.length,
    width: metrics.width,
    height: metrics.height,
  };
}

export function stageGeometry(steps: readonly StoryStep[]): StageGeometry {
  const sizes = steps.map(windowSize);
  const max = {
    columns: Math.max(...sizes.map(size => size.columns)),
    rows: Math.max(...sizes.map(size => size.rows)),
    width: Math.max(...sizes.map(size => size.width)),
    height: Math.max(...sizes.map(size => size.height)),
  };
  const frame = {
    width: round(max.width + 2 * framePadding.x),
    height: round(max.height + 2 * framePadding.y),
  };
  const scale = round((frame.width - tileGap) / (2 * frame.width));
  const block = scale * frame.height + tileLabel;
  const top = -block / 2;
  const firstLeft = -frame.width / 2;
  const x = firstLeft + (scale * frame.width) / 2;
  const y = top + (scale * frame.height) / 2;
  return {
    sizes,
    max,
    frame,
    tile: {
      scale,
      gap: tileGap,
      label: tileLabel,
      top: round(top),
      firstLeft: round(firstLeft),
      secondLeft: round(firstLeft + scale * frame.width + tileGap),
    },
    flight: `translate(${round(x)}em,${round(y)}em) scale(${scale})`,
  };
}

export function windowPose(geometry: StageGeometry, size: WindowSize) {
  const columns = geometry.max.columns - size.columns;
  const rows = (geometry.max.rows - size.rows) * lineHeight;
  return {
    offset: `${round(columns / 2)}ch ${round(rows / 2)}em`,
    clip: `inset(0 ${columns}ch ${round(rows)}em 0 round var(--ci-window-radius))`,
    shade: `${round(size.width / geometry.max.width)} ${round(size.height / geometry.max.height)}`,
  };
}
