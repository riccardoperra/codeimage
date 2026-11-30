import {readFile} from 'node:fs/promises';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

export const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
export const brand = join(root, 'assets/brand');
export const source = join(brand, 'source');
export const logos = join(brand, 'logos');
export const fonts = join(root, 'apps/website/public/fonts');

export const read = file =>
  readFile(
    join(
      /^(mark|logo|wordmark)(-(black|white|on-dark|on-light))?\.svg$/.test(file)
        ? logos
        : source,
      file,
    ),
  );
export const dataUri = async (file, type) =>
  `data:${type};base64,${(await read(file)).toString('base64')}`;
