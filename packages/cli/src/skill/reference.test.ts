import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {describe, expect, it} from 'vitest';
import {ARGS} from '../args';
import {FONT_ARGS} from '../commands/fonts';
import {findSkillDir, SKILL_ARGS} from '../commands/skills';
import {OPTIONS_REFERENCE_PATH, renderOptionsReference} from './reference';

const skillDir = findSkillDir();

function flagsIn(text: string) {
  return new Set(
    [...text.matchAll(/(?<![\w-])--([a-z][a-z0-9-]*)/g)].map(match => match[1]),
  );
}

describe('agent skill', () => {
  it('commits the options reference generated from the CLI definitions', async () => {
    const committed = await readFile(OPTIONS_REFERENCE_PATH, 'utf8');
    expect(
      committed,
      'Run pnpm --filter=@codeimage-app/cli skill:generate',
    ).toBe(renderOptionsReference());
  });

  it('documents every render option in the reference', async () => {
    const documented = flagsIn(await readFile(OPTIONS_REFERENCE_PATH, 'utf8'));
    for (const name of Object.keys(ARGS)) expect(documented).toContain(name);
  });

  it('uses only flags the CLI defines in SKILL.md', async () => {
    const skill = await readFile(join(skillDir, 'SKILL.md'), 'utf8');
    const defined = new Set([
      ...Object.keys(ARGS),
      ...Object.keys(FONT_ARGS),
      ...Object.keys(SKILL_ARGS),
    ]);
    const used = flagsIn(skill);
    expect(used.size).toBeGreaterThan(5);
    expect([...used].filter(flag => !defined.has(flag))).toEqual([]);
  });

  it('names the skill in its frontmatter', async () => {
    const skill = await readFile(join(skillDir, 'SKILL.md'), 'utf8');
    expect(skill).toMatch(/^---\nname: codeimage\ndescription: .+\n---\n/);
  });
});
