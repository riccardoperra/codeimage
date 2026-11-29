import {mkdtemp, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {describe, expect, it} from 'vitest';
import {parseArgs, UsageError} from '../args';
import {planImages} from '../images';
import {planAnimation} from './animate';
import {loadTimeline} from './timeline';

const noStdin = () => Promise.reject(new Error('stdin not expected'));

const timeline = {
  fps: 60,
  easing: 'snappy',
  hold: 1000,
  steps: [
    {code: 'let a = 1;', language: 'typescript', name: 'sum.ts'},
    {code: 'let a = 1;\nlet b = 2;', hold: 1500, transition: 400},
    {code: 'print(1)', language: 'python', easing: 'linear'},
  ],
};

async function plan(json: object, argv: string[] = []) {
  const loaded = await loadTimeline(JSON.stringify(json), noStdin);
  if (!loaded) throw new Error('Expected a timeline');
  const args = parseArgs(['--timeline', JSON.stringify(json), ...argv]);
  if (args.kind !== 'render' || !args.animation)
    throw new Error('Expected animation arguments');
  const [output] = await planImages(args, loaded.inputs);
  return planAnimation(output.snapshot, args.animation, undefined, loaded);
}

describe('timeline flag', () => {
  it('implies --animate and rejects positional files', () => {
    expect(parseArgs(['--timeline', '{}', '-o', 'a.gif'])).toMatchObject({
      animation: {format: 'gif'},
    });
    expect(parseArgs(['--timeline', '{}', '-o', 'a.mp4'])).toMatchObject({
      mp4: true,
    });
    expect(() => parseArgs(['a.ts', '--timeline', '{}'])).toThrow(
      '--timeline: give the code in the timeline steps, not as files',
    );
    expect(() => parseArgs(['--timeline', ' '])).toThrow(UsageError);
  });

  it('turns inline steps into tabs with their own timing', async () => {
    const {document} = await plan(timeline);
    expect(
      document.editor.editors.map(({tabName, languageId, code}) => ({
        tabName,
        languageId,
        code,
      })),
    ).toEqual([
      {tabName: 'sum.ts', languageId: 'typescript', code: 'let a = 1;'},
      {
        tabName: 'sum.ts',
        languageId: 'typescript',
        code: 'let a = 1;\nlet b = 2;',
      },
      {tabName: 'sum.ts', languageId: 'python', code: 'print(1)'},
    ]);
    expect(document.animation).toMatchObject({
      fps: 60,
      easing: 'snappy',
      transitionMs: 700,
      steps: [
        {holdMs: 1000},
        {holdMs: 1500, transition: {ms: 400, easing: 'snappy'}},
        {holdMs: 1000, transition: {ms: 700, easing: 'linear'}},
      ],
    });
  });

  it('lets timing flags override every step', async () => {
    const {document} = await plan(timeline, ['--hold', '200']);
    expect(document.animation.steps.map(step => step.holdMs)).toEqual([
      200, 200, 200,
    ]);
  });

  it('reads files relative to the timeline file, and stdin with -', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'codeimage-timeline-'));
    await writeFile(join(dir, 'a.rs'), 'fn a() {}');
    await writeFile(join(dir, 'b.rs'), 'fn b() {}');
    const json = JSON.stringify({steps: [{file: 'a.rs'}, {file: 'b.rs'}]});
    await writeFile(join(dir, 'timeline.json'), json);
    const fromFile = await loadTimeline(join(dir, 'timeline.json'), noStdin);
    expect(fromFile?.inputs).toEqual([
      {name: 'a.rs', code: 'fn a() {}'},
      {name: 'b.rs', code: 'fn b() {}'},
    ]);
    const fromStdin = await loadTimeline('-', () =>
      Promise.resolve(JSON.stringify({steps: [{code: 'a'}, {code: 'b'}]})),
    );
    expect(fromStdin?.inputs.map(input => input.code)).toEqual(['a', 'b']);
  });

  it('names the field that is wrong', async () => {
    const load = (json: unknown) =>
      loadTimeline(
        typeof json === 'string' ? json : JSON.stringify(json),
        noStdin,
      );
    await expect(load('{nope')).rejects.toThrow('--timeline: invalid JSON');
    await expect(load({steps: [{code: 'a'}]})).rejects.toThrow(
      'steps: needs two or more steps',
    );
    await expect(
      load({steps: [{code: 'a'}, {code: 'b', file: 'b.ts'}]}),
    ).rejects.toThrow('steps.1: give either file or code');
    await expect(
      load({steps: [{code: 'a'}, {code: 'b', hold: 20_000}]}),
    ).rejects.toThrow('steps.1.hold');
    await expect(
      load({steps: [{code: 'a', language: 'klingon'}, {code: 'b'}]}),
    ).rejects.toThrow('steps.0.language: unknown language id');
    await expect(
      load({steps: [{code: 'a', hld: 1}, {code: 'b'}]}),
    ).rejects.toThrow('steps.0');
    await expect(
      load({steps: [{file: 'missing.ts'}, {code: 'b'}]}),
    ).rejects.toThrow(UsageError);
  });
});
