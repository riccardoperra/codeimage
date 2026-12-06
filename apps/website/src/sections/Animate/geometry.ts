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
  readonly file: {
    readonly scale: number;
    readonly top: number;
    readonly height: number;
  };
  readonly flight: string;
};

const framePadding = {x: 3.8, y: 3.4};
const fileRow = 3.2;
const fileGap = 0.8;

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
  const scale = round((frame.height - fileRow - fileGap) / frame.height);
  const top = -frame.height / 2 + scale * frame.height + fileGap;
  return {
    sizes,
    max,
    frame,
    file: {scale, top: round(top), height: fileRow},
    flight: `translateY(${round(-(fileRow + fileGap) / 2)}em) scale(${scale})`,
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
