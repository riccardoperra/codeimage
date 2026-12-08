import {spawn} from 'node:child_process';
import {mkdtemp, readdir, rm, readFile, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {afterEach, beforeEach, describe, expect, it} from 'vitest';
import {PNG} from 'pngjs';
import {stripVTControlCharacters} from 'node:util';
import {renderUsage} from 'citty';
import {COMMAND} from './args';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const projectPath = (path: string) => resolve(root, path);
let dir: string;
beforeEach(async () => {
  dir = await mkdtemp(join(tmpdir(), 'codeimage-cli-'));
});
afterEach(() => rm(dir, {recursive: true, force: true}));
function run(
  args: string[],
  options: {quiet?: boolean; packed?: boolean; env?: NodeJS.ProcessEnv} = {},
) {
  return new Promise<{status: number | null; stdout: Buffer; stderr: string}>(
    (resolveResult, reject) => {
      const child = spawn(
        process.execPath,
        [
          projectPath(
            `packages/cli/${options.packed ? 'publish/' : ''}dist/bin.js`,
          ),
          ...args,
        ],
        {
          cwd: root,
          env: {
            ...process.env,
            CI: '1',
            CODEIMAGE_CACHE_DIR: join(dir, 'cache'),
            ...options.env,
          },
          stdio: ['pipe', 'pipe', 'pipe'],
        },
      );
      const stdout: Buffer[] = [];
      const stderr: Buffer[] = [];
      child.stdout.on('data', data => stdout.push(data));
      child.stderr.on('data', data => stderr.push(data));
      child.on('error', reject);
      child.on('close', status =>
        resolveResult({
          status,
          stdout: Buffer.concat(stdout),
          stderr: Buffer.concat(stderr).toString(),
        }),
      );
      child.stdin.end('const answer = 42;\n');
    },
  );
}
describe('CLI streams', {timeout: 30_000}, () => {
  it.each([['--help'], ['-h'], ['--help', '--quiet']])(
    'includes the plain header in non-TTY help for %j',
    async (...args) => {
      const result = await run(args, {
        env: {
          CI: undefined,
          NO_COLOR: undefined,
          COLORTERM: 'truecolor',
          TERM: 'xterm-256color',
        },
      });
      expect(result.status, result.stderr).toBe(0);
      expect(result.stdout.length).toBe(0);
      const usage = stripVTControlCharacters(
        await renderUsage(COMMAND),
      ).replace(' (codeimage)', '');
      expect(result.stderr).toBe(
        `CodeImage CLI\nhttps://app.codeimage.dev · https://github.com/riccardoperra/codeimage\n\n${usage.endsWith('\n') ? usage : `${usage}\n`}Fonts: codeimage fonts install [ids...] [--all] [--offline] | list [--json] | clean [-y]\nVideo: codeimage a.ts b.ts --animate -o demo.mp4 [--ffmpeg <path>] (requires ffmpeg with libx264)\nTimeline: codeimage --timeline steps.json -o demo.mp4, or --timeline - with the JSON on stdin\nAgents: codeimage skills prints the agent skill; codeimage skills --path prints its folder\n`,
      );
    },
  );
  it.each([false, true])(
    'pipes a valid PNG with no terminal text, packed=%s',
    async packed => {
      const result = await run(['--offline'], {packed});
      expect(result.status, result.stderr).toBe(0);
      expect(result.stdout.subarray(0, 8)).toEqual(
        Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
      );
      expect(PNG.sync.read(result.stdout).width).toBeGreaterThan(0);
      expect(result.stderr).not.toContain('\x1b');
      expect(result.stderr).not.toContain('CodeImage CLI');
      expect(await readdir(dir)).toEqual([]);
    },
  );
  it.each([false, true])(
    'prints only the primary file path to stdout, quiet=%s',
    async quiet => {
      const path = join(dir, 'out with spaces.png');
      const image = await run([
        '--offline',
        '-o',
        path,
        '--alt',
        ...(quiet ? ['--quiet'] : []),
      ]);
      expect(image.status, image.stderr).toBe(0);
      expect(image.stdout.toString()).toBe(`${path}\n`);
      expect(PNG.sync.read(await readFile(path)).width).toBeGreaterThan(0);
      expect(await readFile(`${path}.alt.txt`, 'utf8')).toContain('answer');
      expect(image.stderr).toContain(`${path} · `);
      expect(image.stderr).toMatch(/\d+ B · \d+ ms/);
      expect(image.stderr).toContain(`${path}.alt.txt`);
    },
  );
  it.each([false, true])(
    'prints per-tab paths in write order without sidecars, quiet=%s',
    async quiet => {
      const files = [join(dir, 'b.ts'), join(dir, 'a.ts')];
      await writeFile(files[0], 'const second = 2;\n');
      await writeFile(files[1], 'const first = 1;\n');
      const paths = [join(dir, 'out-01.png'), join(dir, 'out-02.png')];
      const result = await run([
        ...files,
        '--offline',
        '--split-tabs',
        '--alt',
        '-o',
        join(dir, 'out.png'),
        ...(quiet ? ['--quiet'] : []),
      ]);
      expect(result.status, result.stderr).toBe(0);
      expect(result.stdout.toString()).toBe(`${paths.join('\n')}\n`);
      for (const [index, path] of paths.entries()) {
        expect(PNG.sync.read(await readFile(path)).width).toBeGreaterThan(0);
        expect(await readFile(`${path}.alt.txt`, 'utf8')).toContain(
          ['second', 'first'][index],
        );
      }
    },
  );
  it.each([false, true])(
    'prints the agent skill and its folder, packed=%s',
    async packed => {
      const text = await run(['skills'], {packed});
      expect(text.status, text.stderr).toBe(0);
      expect(text.stderr).toBe('');
      const output = text.stdout.toString();
      expect(output).toMatch(/^---\nname: codeimage\n/);
      expect(output).toContain('# CodeImage CLI options');
      const path = await run(['skills', '--path'], {packed});
      expect(path.status, path.stderr).toBe(0);
      const folder = path.stdout.toString().trimEnd();
      expect(folder).toBe(
        projectPath(`packages/cli/${packed ? 'publish/' : ''}skills/codeimage`),
      );
      expect(await readFile(join(folder, 'SKILL.md'), 'utf8')).toBe(
        output.slice(0, output.indexOf('# CodeImage CLI options')).trimEnd() +
          '\n',
      );
      expect(output.slice(output.indexOf('# CodeImage CLI options'))).toBe(
        await readFile(join(folder, 'references', 'options.md'), 'utf8'),
      );
    },
  );
  it('keeps help and human inventory off stdout', async () => {
    for (const args of [['--help'], ['fonts', 'list']]) {
      const result = await run(args);
      expect(result.status, result.stderr).toBe(0);
      expect(result.stdout.length).toBe(0);
      expect(result.stderr).not.toContain('\x1b');
    }
  });
  it.each([false, true])(
    'writes JSON inventory only to stdout, packed=%s',
    async packed => {
      const result = await run(['fonts', 'list', '--json'], {packed});
      expect(result.status, result.stderr).toBe(0);
      expect(result.stderr).toBe('');
      expect(JSON.parse(result.stdout.toString())).toEqual(
        expect.arrayContaining([
          expect.objectContaining({id: 'ui', state: 'bundled'}),
        ]),
      );
    },
  );
  it('packs only the same allowlisted Inter/JB font files', async () => {
    const fonts = (
      await readdir(projectPath('packages/cli/publish/dist/fonts'))
    ).filter(file => /\.(ttf|woff2)$/.test(file));
    expect(fonts.length).toBe(9);
    expect(fonts.every(file => /^(Inter|inter-|jetbrains-)/.test(file))).toBe(
      true,
    );
  });
  it('reports offline misses and usage errors with the right exit codes', async () => {
    const offline = await run(['--offline', '--font=fira-code']);
    expect(offline.status).toBe(1);
    expect(offline.stdout.length).toBe(0);
    expect(offline.stderr).toContain('codeimage fonts install fira-code');
    for (const args of [
      ['fonts', 'install'],
      ['--font-file=/missing.ttf'],
      ['--font=bad'],
      ['fonts', 'install', 'bad'],
    ]) {
      const result = await run(args);
      expect(result.status, result.stderr).toBe(2);
      expect(result.stdout.length).toBe(0);
    }
  });
  it('writes an animation to a file or to stdout, with notes only on stderr', async () => {
    const files = [join(dir, 'a.ts'), join(dir, 'b.ts')];
    await writeFile(files[0], 'const a = 1;\n');
    await writeFile(files[1], 'const a = 1;\nconst b = [a, a];\n');
    const timing = ['--animate', '--hold', '100', '--transition', '200'];
    const path = join(dir, 'out.gif');
    const gif = await run([
      ...files,
      '--offline',
      ...timing,
      '--fps',
      '30',
      '-o',
      path,
    ]);
    expect(gif.status, gif.stderr).toBe(0);
    expect(gif.stdout.toString()).toBe(`${path}\n`);
    expect((await readFile(path)).subarray(0, 6).toString()).toBe('GIF89a');
    expect(gif.stderr).toContain('so this one plays at 25 instead of 30');
    expect(gif.stderr).toContain(path);
    const piped = await run([...files, '--offline', ...timing, '-o', '-']);
    expect(piped.status, piped.stderr).toBe(0);
    expect(piped.stdout.subarray(8, 12).toString()).toBe('WEBP');
    expect(piped.stderr).not.toContain('\x1b');
    expect(
      (await readdir(dir)).filter(file => file.endsWith('.partial')),
    ).toEqual([]);
  });
  it('renders a local font without touching the cache', async () => {
    const path = projectPath(
      'apps/codeimage/public/assets/fonts/monaspace/MonaspaceNeonVarVF[wght,wdth,slnt].ttf',
    );
    const result = await run(['--offline', '--quiet', '--font-file', path]);
    expect(result.status, result.stderr).toBe(0);
    expect(PNG.sync.read(result.stdout).width).toBeGreaterThan(0);
    expect(await readdir(dir)).toEqual([]);
    expect(result.stderr).not.toContain('\x1b');
  });
});
