import {existsSync} from 'node:fs';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseArgs} from 'node:util';
import {UsageError} from '../errors';

export const SKILL_ARGS = {
  path: {type: 'boolean'},
  help: {type: 'boolean', short: 'h'},
} as const;

export function parseSkillArgs(argv: string[]) {
  let values;
  try {
    ({values} = parseArgs({args: argv, options: SKILL_ARGS}));
  } catch (error) {
    throw new UsageError(
      error instanceof Error ? error.message : String(error),
    );
  }
  if (values.help) return {kind: 'help'} as const;
  return {kind: 'skills', path: values.path ?? false} as const;
}

export type SkillCommand = Extract<
  ReturnType<typeof parseSkillArgs>,
  {kind: 'skills'}
>;

export function findSkillDir(from = import.meta.url) {
  for (const candidate of ['../skills/codeimage', '../../skills/codeimage']) {
    const dir = fileURLToPath(new URL(candidate, from));
    if (existsSync(join(dir, 'SKILL.md'))) return dir;
  }
  throw new Error('The codeimage skill folder is missing from this install');
}

export async function runSkillCommand(args: SkillCommand) {
  const dir = findSkillDir();
  if (args.path) {
    process.stdout.write(`${dir}\n`);
    return;
  }
  const [skill, options] = await Promise.all([
    readFile(join(dir, 'SKILL.md'), 'utf8'),
    readFile(join(dir, 'references', 'options.md'), 'utf8'),
  ]);
  process.stdout.write(`${skill.trimEnd()}\n\n${options.trimEnd()}\n`);
}
