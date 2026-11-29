import {SUPPORTED_LANGUAGES} from '@codeimage/config';
import {
  ANIMATION_DEFAULTS,
  ANIMATION_FPS,
  parseEasing,
} from '@codeimage/render';
import {readFile} from 'node:fs/promises';
import {basename, dirname, resolve} from 'node:path';
import {z} from 'zod';
import {formatIssues, UsageError} from '../errors';
import type {CodeInput} from '../snapshot';
import type {Flag, FlagValues} from './index';

const hold = z.number().min(0).max(10_000);
const transition = z.number().min(100).max(5000);
const easing = z.string().refine(value => parseEasing(value) !== null, {
  message:
    'expected smooth, snappy, strong, linear, or cubic-bezier(x1, y1, x2, y2)',
});
const language = z
  .string()
  .refine(id => SUPPORTED_LANGUAGES.some(language => language.id === id), {
    message: 'unknown language id, see --lang in the options reference',
  });

const stepSchema = z
  .strictObject({
    file: z.string().min(1).optional(),
    code: z.string().optional(),
    language: language.optional(),
    name: z.string().min(1).max(80).optional(),
    hold: hold.optional(),
    transition: transition.optional(),
    easing: easing.optional(),
  })
  .refine(step => (step.file === undefined) !== (step.code === undefined), {
    message: 'give either file or code',
  });

const timelineSchema = z.strictObject({
  fps: z
    .number()
    .refine(fps => ANIMATION_FPS.some(value => value === fps), {
      message: 'expected 24, 30, 50, or 60',
    })
    .optional(),
  easing: easing.optional(),
  hold: hold.optional(),
  transition: transition.optional(),
  header: z
    .strictObject({
      mode: z.enum(['tab', 'tabs', 'title']),
      title: z.string().max(80).optional(),
    })
    .optional(),
  steps: z.array(stepSchema).min(2, 'needs two or more steps'),
});

type TimelineStep = z.output<typeof stepSchema>;
export type TimelineDocument = z.output<typeof timelineSchema>;

export interface Timeline {
  inputs: CodeInput[];
  animation: Record<string, unknown>;
}

export function parseTimeline(text: string): TimelineDocument {
  let value: unknown;
  try {
    value = JSON.parse(text);
  } catch (error) {
    throw new UsageError(
      `--timeline: invalid JSON. ${error instanceof Error ? error.message : String(error)}`,
    );
  }
  const parsed = timelineSchema.safeParse(value);
  if (!parsed.success) {
    throw new UsageError(`--timeline: ${formatIssues(parsed.error.issues)}`);
  }
  return parsed.data;
}

function stepTiming(
  step: TimelineStep,
  index: number,
  timeline: TimelineDocument,
) {
  const timing: Record<string, unknown> = {holdMs: step.hold ?? timeline.hold};
  if (index > 0 && (step.transition ?? step.easing) !== undefined) {
    timing.transition = {
      ms:
        step.transition ??
        timeline.transition ??
        ANIMATION_DEFAULTS.transitionMs,
      easing: step.easing ?? timeline.easing ?? ANIMATION_DEFAULTS.easing,
    };
  }
  return timing;
}

export function timelineAnimation(timeline: TimelineDocument) {
  return Object.fromEntries(
    Object.entries({
      fps: timeline.fps,
      easing: timeline.easing,
      transitionMs: timeline.transition,
      header: timeline.header && {title: '', ...timeline.header},
      steps: timeline.steps.map((step, index) =>
        stepTiming(step, index, timeline),
      ),
    }).filter(([, value]) => value !== undefined),
  );
}

async function readStep(path: string) {
  try {
    return await readFile(path, 'utf8');
  } catch (error) {
    throw new UsageError(
      `--timeline: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
}

export async function timelineInputs(
  timeline: TimelineDocument,
  baseDir: string,
): Promise<CodeInput[]> {
  let lastName = 'snippet';
  const inputs: CodeInput[] = [];
  for (const step of timeline.steps) {
    const path =
      step.file === undefined ? undefined : resolve(baseDir, step.file);
    const name = step.name ?? (path ? basename(path) : lastName);
    lastName = name;
    inputs.push({
      name,
      code: path ? await readStep(path) : (step.code ?? ''),
      ...(step.language && {language: step.language}),
    });
  }
  return inputs;
}

export async function loadTimeline(
  value: FlagValues[string],
  readStdin: () => Promise<string>,
): Promise<Timeline | undefined> {
  if (typeof value !== 'string') return undefined;
  const inline = value.trimStart().startsWith('{');
  let text = value;
  let baseDir = process.cwd();
  if (value === '-') text = await readStdin();
  else if (!inline) {
    text = await readStep(value);
    baseDir = dirname(resolve(value));
  }
  const timeline = parseTimeline(text);
  return {
    inputs: await timelineInputs(timeline, baseDir),
    animation: timelineAnimation(timeline),
  };
}

export function mergeAnimation(saved: unknown, timeline?: Timeline) {
  if (!timeline) return saved;
  return {
    ...(typeof saved === 'object' && saved !== null ? saved : {}),
    ...timeline.animation,
  };
}

export const timelineFlag: Flag = {
  args: {
    timeline: {
      type: 'string',
      valueHint: 'json',
      description:
        'Animation timeline as a JSON file path, inline JSON, or - for stdin. Implies --animate',
    },
  },
  validate(values: FlagValues) {
    if (values.timeline === undefined) return;
    if (typeof values.timeline !== 'string' || !values.timeline.trim()) {
      throw new UsageError(
        '--timeline: expected a JSON file path, inline JSON, or -',
      );
    }
  },
};
