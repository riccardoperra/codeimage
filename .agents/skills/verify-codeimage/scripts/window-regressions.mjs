import assert from 'node:assert/strict';
import {verifyWatermark} from './watermark.mjs';

export async function auditWindowRegressions(
  feature,
  {page, out, download, section, windowStyle, editor},
) {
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
