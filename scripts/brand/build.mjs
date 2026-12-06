import {mkdir, writeFile, copyFile} from 'node:fs/promises';
import {dirname, join} from 'node:path';
import {chromium} from 'playwright';
import {
  bannerLayout,
  ogLayout,
  social,
  socialPreviewLayout,
  terminal,
} from './cards.mjs';
import {brand, dataUri, read, root} from './paths.mjs';

const cliPackage = '@codeimage-app/cli';

const appCopies = [
  ['icons/favicon.ico', 'apps/codeimage/public/assets/favicon.ico'],
  ['icons/favicon.svg', 'apps/codeimage/public/assets/favicon.svg'],
  [
    'icons/apple-touch-icon.png',
    'apps/codeimage/public/pwa/apple-icon-180.png',
  ],
  [
    'icons/icon-192-maskable.png',
    'apps/codeimage/public/pwa/manifest-icon-192.maskable.png',
  ],
  [
    'icons/icon-512-maskable.png',
    'apps/codeimage/public/pwa/manifest-icon-512.maskable.png',
  ],
  [
    'logos/logo-on-dark.svg',
    'apps/codeimage/public/assets/codeimage-logo-blue-svg-v1.svg',
  ],
  ['social/og-dark.png', 'apps/codeimage/public/assets/og.png'],
  ['icons/favicon.ico', 'apps/website/public/favicon.ico'],
  ['icons/favicon.svg', 'apps/website/public/favicon.svg'],
  ['icons/apple-touch-icon.png', 'apps/website/public/apple-touch-icon.png'],
  ['icons/icon-192.png', 'apps/website/public/icon-192.png'],
  ['icons/icon-512.png', 'apps/website/public/icon-512.png'],
  ['icons/icon-192-maskable.png', 'apps/website/public/icon-192-maskable.png'],
  ['icons/icon-512-maskable.png', 'apps/website/public/icon-512-maskable.png'],
  ['social/og-light.png', 'apps/website/public/og.png'],
];

const out = async (path, data) => {
  const target = join(brand, path);
  await mkdir(dirname(target), {recursive: true});
  await writeFile(target, data);
  return target;
};

async function renderSvg(page, file, size) {
  const svg = await dataUri(file, 'image/svg+xml');
  await page.setViewportSize({width: size, height: size});
  await page.setContent(
    `<style>*{margin:0}html,body{background:transparent}</style><img src="${svg}" width="${size}" height="${size}" style="display:block">`,
  );
  await page.locator('img').evaluate(img => img.decode());
  return page.screenshot({omitBackground: true});
}

async function renderLogo(page, file, width) {
  const svg = await dataUri(file, 'image/svg+xml');
  const [, , vbWidth, vbHeight] = (await read(file))
    .toString()
    .match(/viewBox="([^"]+)"/)[1]
    .split(' ')
    .map(Number);
  const height = Math.round((width * vbHeight) / vbWidth);
  await page.setViewportSize({width, height});
  await page.setContent(
    `<style>*{margin:0}html,body{background:transparent}</style><img src="${svg}" width="${width}" height="${height}" style="display:block">`,
  );
  await page.locator('img').evaluate(img => img.decode());
  return page.screenshot({omitBackground: true});
}

function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + images.length * 16;
  const entries = images.map(({size, png}) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(png.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += png.length;
    return entry;
  });
  return Buffer.concat([header, ...entries, ...images.map(i => i.png)]);
}

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage({deviceScaleFactor: 1});

  const iconSizes = [16, 32, 48, 64, 128, 192, 256, 512, 1024];
  const icons = {};
  for (const size of iconSizes) {
    icons[size] = await renderSvg(page, 'mark.svg', size);
    await out(`icons/icon-${size}.png`, icons[size]);
  }
  await out(
    'icons/favicon.ico',
    ico([16, 32, 48].map(size => ({size, png: icons[size]}))),
  );
  await out('icons/favicon.svg', await read('mark.svg'));
  await out(
    'icons/apple-touch-icon.png',
    await renderSvg(page, 'mark-square.svg', 180),
  );
  for (const size of [192, 512]) {
    await out(
      `icons/icon-${size}-maskable.png`,
      await renderSvg(page, 'mark-maskable.svg', size),
    );
  }

  for (const file of [
    'logo-on-dark',
    'logo-on-light',
    'logo-black',
    'logo-white',
    'wordmark-on-dark',
    'wordmark-on-light',
    'wordmark-black',
    'wordmark-white',
  ]) {
    await out(`logos/${file}.png`, await renderLogo(page, `${file}.svg`, 1888));
  }
  for (const file of ['mark', 'mark-black', 'mark-white']) {
    await out(`logos/${file}.png`, await renderSvg(page, `${file}.svg`, 1024));
  }

  const codeWindow = `<img src="${await dataUri('code-window.png', 'image/png')}">`;
  const cliArt = terminal([
    ['comment', 'A file to an image.'],
    ['command', `pnpm dlx ${cliPackage} src/example.ts -o example.png`],
    ['comment', 'Your diff, marked.'],
    ['command', `git diff | pnpm dlx ${cliPackage} --diff -o changes.png`],
    ['comment', 'Two files, one animation.'],
    [
      'command',
      `pnpm dlx ${cliPackage} before.ts after.ts --animate -o change.gif`,
    ],
  ]);

  const cards = [];
  for (const theme of ['dark', 'light']) {
    cards.push({
      file: `social/og-${theme}.png`,
      width: 1200,
      height: 630,
      theme,
      layout: ogLayout,
      title:
        'Beautify your code screenshots. <em>And now,<br>animate them.</em>',
      url: 'codeimage.dev',
      art: codeWindow,
    });
    cards.push({
      file: `social/readme-banner-${theme}.png`,
      width: 1280,
      height: 420,
      theme,
      layout: bannerLayout,
      title: 'Beautify your code screenshots. <em>Then animate them.</em>',
      subtitle:
        'Free and open source. On the web, in your terminal and for agents.',
      art: codeWindow,
    });
    cards.push({
      file: `social/cli-banner-${theme}.png`,
      width: 1280,
      height: 420,
      theme,
      layout: {
        ...bannerLayout,
        title: 44,
        textWidth: 580,
        frameX: 628,
        frameW: 700,
        framePad: 34,
        frameY: 70,
      },
      title: 'Code images and videos <em>from your terminal.</em>',
      subtitle:
        'Renders in Node, with no browser. Secrets are redacted by default.',
      art: cliArt,
    });
  }
  cards.push({
    file: 'social/github-social-preview.png',
    width: 1280,
    height: 640,
    theme: 'dark',
    layout: socialPreviewLayout,
    title: 'Beautify your code screenshots. <em>And now,<br>animate them.</em>',
    url: 'github.com/riccardoperra/codeimage',
    art: codeWindow,
  });

  const cardPage = await browser.newPage({deviceScaleFactor: 2});
  for (const card of cards) {
    await cardPage.setViewportSize({width: card.width, height: card.height});
    await cardPage.setContent(await social(card));
    await cardPage.evaluate(() => document.fonts.ready);
    await out(card.file, await cardPage.screenshot());
  }

  await browser.close();

  for (const [from, to] of appCopies) {
    await copyFile(join(brand, from), join(root, to));
  }
}

await main();
