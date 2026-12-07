import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {PNG} from 'pngjs';
import {verifyWatermark} from './watermark.mjs';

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
