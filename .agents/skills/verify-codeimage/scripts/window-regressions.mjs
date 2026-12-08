import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {PNG} from 'pngjs';
import {verifyWatermark} from './watermark.mjs';

async function verifyAccentWash({
  page,
  download,
  section,
  windowStyle,
  editor,
}) {
  await section('themes');
  await page
    .getByRole('textbox', {name: 'Search themes', exact: true})
    .fill('Fleet Dark');
  const theme = page.getByRole('option', {name: /^Fleet Dark/});
  await theme.click();
  assert.equal(await theme.getAttribute('aria-selected'), 'true');
  await editor().fill(
    '\nfunction Counter() {\n  const [count, setCount] = createSignal(0);\n\n  return <div>{count()}</div>;\n}\n\n',
  );
  await windowStyle('macOS');

  const frame = page.locator('[data-fit-scale] [data-watermark-frame]');
  const code = frame.locator('.cm-editor');
  const controls = page.locator('[data-control="window.surface"]');
  const samples = [];
  for (const [label, surface] of [
    ['Solid', 'solid'],
    ['Accent wash', 'wash'],
  ]) {
    await controls.getByText(label, {exact: true}).click();
    assert.equal(
      await frame.locator('[data-surface]').getAttribute('data-surface'),
      surface,
    );
    const bounds = await frame.boundingBox();
    const codeBounds = await code.boundingBox();
    assert.ok(bounds && codeBounds);
    const image = PNG.sync.read(await download(`fleet-dark-${surface}.png`));
    const x = Math.floor(
      ((codeBounds.x + 12 - bounds.x) / bounds.width) * image.width,
    );
    const y = Math.floor(
      ((codeBounds.y + 8 - bounds.y) / bounds.height) * image.height,
    );
    const start = (y * image.width + x) * 4;
    samples.push([...image.data.subarray(start, start + 3)]);
  }
  const [solid, wash] = samples;
  assert.ok(
    wash[1] > solid[1] + 8,
    `Fleet Dark's cyan wash reaches the code background (solid ${solid}, wash ${wash})`,
  );
  return {solid, wash};
}

export async function auditWindowRegressions(
  feature,
  {page, out, download, section, windowStyle, editor, shot},
) {
  await feature('appearance', async () => {
    await section('themes');
    await page
      .getByRole('textbox', {name: 'Search themes', exact: true})
      .fill('Dracula');
    const option = page.getByRole('option', {
      name: 'Dracula Dark theme',
      exact: true,
    });
    await option.click();
    assert.equal(await option.getAttribute('aria-selected'), 'true');
    await editor().fill('const dracula = true;');
    PNG.sync.read(await download('dracula.png'));
    await section('window');
    const surfaceTiles = page.locator('[data-control="window.surface"]');
    const wash = surfaceTiles.getByRole('radio', {
      name: 'Accent wash',
      exact: true,
    });
    await surfaceTiles
      .getByRole('radio', {name: 'Solid', exact: true})
      .press('ArrowRight');
    assert.ok(await wash.isChecked(), 'Accent wash surface tile checked');
    const surface = page
      .locator('.cm-editor')
      .first()
      .locator('xpath=ancestor::*[@data-surface][1]');
    assert.equal(await surface.getAttribute('data-surface'), 'wash');
    await surface.screenshot({path: resolve(out, 'appearance-wash.png')});
    PNG.sync.read(await download('wash.png'));
    await page
      .locator('[data-control="window.style"]')
      .getByRole('button')
      .click();
    const picker = page.getByRole('dialog', {name: 'Window', exact: true});
    const styles = picker.getByRole('radiogroup', {
      name: 'Window style',
      exact: true,
    });
    assert.equal(await styles.getByRole('radio').count(), 7);
    await styles.getByText('Windows', {exact: true}).click();
    const windows = styles.getByRole('radio', {name: 'Windows', exact: true});
    assert.ok(await windows.isChecked());
    assert.equal(
      await windows.evaluate(input => {
        const label = input.labels?.item(0);
        return label && getComputedStyle(label).display;
      }),
      'flex',
      'Window tiles use the CodeUI card stylesheet',
    );
    await shot('appearance-window-styles');
    await picker.getByRole('button', {name: 'Close', exact: true}).click();
  });

  await feature('export-accent-wash', () =>
    verifyAccentWash({page, download, section, windowStyle, editor}),
  );

  await feature('watermark', async () => {
    await verifyWatermark({page, out, download, section, windowStyle});
  });
  await feature('tab-accent', async () => {
    await section('window');
    const accent = page
      .locator('[data-control="window.accent"]')
      .getByRole('switch');
    const header = page.locator('[data-fit-scale] [data-watermark-header]');
    for (const name of ['macOS', 'Windows']) {
      await windowStyle(name);
      if (await accent.isChecked()) await accent.press('Space');
      assert.equal(await header.getAttribute('data-accent-visible'), 'false');
      const plain = await header.evaluate(
        element => getComputedStyle(element).backgroundColor,
      );
      await accent.press('Space');
      assert.equal(await header.getAttribute('data-accent-visible'), 'true');
      await page.waitForFunction(
        plain => {
          const header = document.querySelector(
            '[data-fit-scale] [data-watermark-header]',
          );
          return header && getComputedStyle(header).backgroundColor !== plain;
        },
        plain,
        {timeout: 2000},
      );
    }
  });
  await feature('animation-watermark', async () => {
    await editor().fill('let value = 1;\n\n\n\n');
    await page.locator('[data-animate-toggle]').click();
    await page.locator('[data-timeline] [data-animation-add-tab]').click();
    await editor().fill('let value = 2;\n\n\n\n');
    await page.locator('[data-bar-play]').click();
    const stage = page.locator('[data-animation-stage]');
    await stage.waitFor({state: 'visible'});
    const samples = await stage.evaluate(
      element =>
        new Promise(resolve => {
          const scenes = new Map();
          const deadline = performance.now() + 6000;
          const sample = () => {
            const scene = element.querySelector(
              '[data-animation-scene][style*="display: block"]',
            );
            const home = scene?.querySelector('[data-watermark-home]:has(svg)');
            if (home) {
              let opacity = 1;
              for (let node = home; node !== element; node = node.parentElement)
                opacity *= Number(getComputedStyle(node).opacity);
              const id = scene.getAttribute('data-animation-scene');
              scenes.set(id, Math.min(opacity, scenes.get(id) ?? 1));
            }
            if (scenes.size >= 3 || performance.now() >= deadline)
              resolve([...scenes.values()]);
            else requestAnimationFrame(sample);
          };
          requestAnimationFrame(sample);
        }),
    );
    assert.equal(samples.length, 3);
    assert.ok(
      samples.every(opacity => opacity >= 0.34),
      JSON.stringify(samples),
    );
  });
}
