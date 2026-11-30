#!/usr/bin/env node
import {rmSync} from 'node:fs';
import {readFile, rename, rm, writeFile} from 'node:fs/promises';
import {renderUsage} from 'citty';
import {COMMAND, parseArgs, UsageError} from './args';
import {FLAGS} from './flags';
import {createRenderer} from '@codeimage/render';
import type {SnapshotDocument} from '@codeimage/render';
import {planAnimation} from './flags/animate';
import {loadTimeline} from './flags/timeline';
import {runFontCommand} from './commands/fonts';
import {runSkillCommand} from './commands/skills';
import {planImages} from './images';
import {parsePreset} from './snapshot';
import type {CodeInput} from './snapshot';
import {createUi} from './ui';
import {describeError} from './errors';
import {stopVideo} from './video/lifecycle';

const ui = createUi(process.argv.includes('--quiet'));

async function readInput(path: string, prefix = '') {
  try {
    return await readFile(path, 'utf8');
  } catch (error) {
    throw new UsageError(
      `${prefix}${error instanceof Error ? error.message : String(error)}`,
    );
  }
}

async function readStdin() {
  if (process.stdin.isTTY) {
    throw new UsageError('stdin (-) is a terminal: pipe code into codeimage');
  }
  process.stdin.setEncoding('utf8');
  let code = '';
  for await (const chunk of process.stdin) code += chunk;
  if (!code) throw new UsageError('stdin is empty');
  return code;
}

async function readFiles(files: string[]) {
  const inputs: CodeInput[] = [];
  for (const file of files.length ? files : ['-']) {
    inputs.push(
      file === '-'
        ? {name: 'stdin', code: await readStdin()}
        : {name: file, code: await readInput(file)},
    );
  }
  return inputs;
}

type Subcommand = Exclude<
  ReturnType<typeof parseArgs>,
  {kind: 'render'} | {kind: 'help'}
>;

function runSubcommand(args: Subcommand) {
  return args.kind === 'skills'
    ? runSkillCommand(args)
    : runFontCommand(args, ui);
}

async function main() {
  const args = parseArgs(process.argv.slice(2), !!process.stdout.isTTY);
  if (args.kind === 'help') {
    ui.usage(await renderUsage(COMMAND));
    ui.text(
      'Fonts: codeimage fonts install [ids...] [--all] [--offline] | list [--json] | clean [-y]',
    );
    ui.text(
      'Video: codeimage a.ts b.ts --animate -o demo.mp4 [--ffmpeg <path>] (requires ffmpeg with libx264)',
    );
    ui.text(
      'Timeline: codeimage --timeline steps.json -o demo.mp4, or --timeline - with the JSON on stdin',
    );
    ui.text(
      'Agents: codeimage skills prints the agent skill; codeimage skills --path prints its folder',
    );
    return;
  }
  if (args.kind !== 'render') {
    await runSubcommand(args);
    return;
  }
  const renderer = createRenderer({
    offline: args.values.offline === true,
    onEvent: ui.fontEvent,
    codeFontFile:
      typeof args.values['font-file'] === 'string'
        ? args.values['font-file']
        : undefined,
  });
  const timeline = await loadTimeline(args.values.timeline, readStdin);
  if (!timeline && !args.files.length && process.stdin.isTTY) {
    ui.usage(await renderUsage(COMMAND));
    process.exitCode = 2;
    return;
  }
  const preset = args.preset
    ? parsePreset(await readInput(args.preset, '--preset: '))
    : undefined;
  const inputs = timeline?.inputs ?? (await readFiles(args.files));
  const outputs = await planImages(args, inputs, preset);
  const render = (snapshot: SnapshotDocument) => {
    if (!args.animation) return renderer.render(snapshot);
    const {document, notes} = planAnimation(
      snapshot,
      args.animation,
      preset,
      timeline,
    );
    for (const note of notes) ui.warn(note);
    return renderer.renderAnimation(document);
  };
  for (const output of outputs) {
    const started = performance.now();
    if (args.mp4 && args.animation) {
      const {document} = planAnimation(
        output.snapshot,
        args.animation,
        preset,
        timeline,
      );
      const {exportMp4} = await import('./video/ffmpeg');
      const {resolveFfmpeg} = await import('./video/ffmpegSetup');
      const ffmpeg = await resolveFfmpeg({
        path: args.ffmpeg,
        prompts: ui.prompts,
        warn: ui.warn,
      });
      const {bytes} = await ui.run('Rendering MP4', async () =>
        exportMp4({
          animation: await renderer.animationFrames(document),
          ffmpeg,
          output: output.path,
        }),
      );
      ui.rendered({path: output.path, bytes, ms: performance.now() - started});
      continue;
    }
    const image = await ui.run(
      args.animation ? 'Rendering the animation' : 'Rendering',
      () => render(output.snapshot),
    );
    if (output.path === '-') {
      await new Promise<void>((resolve, reject) => {
        process.stdout.write(image, error =>
          error ? reject(error) : resolve(),
        );
      });
    } else {
      await writeAtomically(output.path, image);
    }
    ui.rendered({
      path: output.path,
      bytes:
        typeof image === 'string' ? Buffer.byteLength(image) : image.byteLength,
      ms: performance.now() - started,
    });
    for (const flag of FLAGS) {
      for (const sidecar of flag.sidecars?.(output, args.values) ?? []) {
        await writeFile(sidecar.path, sidecar.text);
        ui.success(sidecar.path);
      }
    }
  }
}

let partial: string | undefined;

async function writeAtomically(path: string, data: string | Uint8Array) {
  partial = `${path}.${process.pid}.partial`;
  try {
    await writeFile(partial, data);
    await rename(partial, path);
  } catch (error) {
    await rm(partial, {force: true});
    throw error;
  } finally {
    partial = undefined;
  }
}

function removePartialAndStop(signal: NodeJS.Signals) {
  stopVideo();
  if (partial) rmSync(partial, {force: true});
  process.removeAllListeners(signal);
  process.kill(process.pid, signal);
}

process.on('SIGINT', removePartialAndStop);
process.on('SIGTERM', removePartialAndStop);

let reported: unknown;
function report(error: unknown) {
  if (reported === error) return;
  reported = error;
  const description = describeError(error);
  ui.error(description);
  process.exitCode = description.exitCode;
}
process.stdout.on('error', report);
main().catch(report);
