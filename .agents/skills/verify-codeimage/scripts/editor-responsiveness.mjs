import assert from 'node:assert/strict';
import {PNG} from 'pngjs';

export async function auditEditor({feature, fresh, doctor, editor, page}) {
  await feature('editor', async () => {
    await doctor();
    await editor().fill('const audit = 1;');
    await editor().press('End');
    await page.keyboard.type('x');
    await page.keyboard.press('ControlOrMeta+z');
    assert.equal(await editor().innerText(), 'const audit = 1;');
  });
  await feature('export-menu-icon', async () => {
    const more = page.getByRole('button', {
      name: 'More ways to export',
      exact: true,
    });
    const chevron = more.locator('svg');
    const originalViewport = page.viewportSize();
    try {
      for (const width of [1440, 390]) {
        await page.setViewportSize({width, height: 900});
        await chevron.waitFor();
        const bounds = await chevron.boundingBox();
        assert.equal(bounds.width, 16, 'Export chevron width');
        assert.equal(bounds.height, 16, 'Export chevron height');
        const {data} = PNG.sync.read(await chevron.screenshot({scale: 'css'}));
        assert.ok(
          data.some((value, index) => value !== data[index % 4]),
          'Export chevron paints over the button background',
        );
        await more.click();
        assert.equal(await more.getAttribute('aria-expanded'), 'true');
        await page.keyboard.press('Escape');
        assert.equal(await more.getAttribute('aria-expanded'), 'false');
      }
    } finally {
      await page.setViewportSize(originalViewport);
    }
  });
  await feature('responsive-editor', async () => {
    for (const layout of ['inspector', 'studio', 'dock']) {
      await fresh(
        {
          name: `responsive-${layout}`,
          layout,
          viewport: {width: 1440, height: 900},
        },
        async ({page, doctor, editor}) => {
          await doctor();
          const desktopExport = page.locator('header [data-export-image]');
          const dockCompact = page
            .locator('.unified-editor [data-compact]')
            .filter({
              has: page.locator('[data-control-dock]'),
            });
          const railSide = page
            .getByRole('navigation', {name: 'Editor panels'})
            .locator('..');
          const code = 'const responsiveEditor = true;';
          await editor().fill(code);
          const editorNode = await editor().elementHandle();
          await desktopExport.waitFor();

          for (const width of [768, 767, 390, 1440]) {
            await page.setViewportSize({width, height: 900});
            const compact = width <= 768;
            await desktopExport.waitFor({
              state: compact ? 'detached' : 'visible',
            });
            await page.locator('[data-export-image]:visible').waitFor();
            if (layout === 'dock') {
              await dockCompact.waitFor({
                state: width <= 767 ? 'attached' : 'detached',
              });
            }
            if (layout === 'studio') {
              await railSide
                .locator(
                  `xpath=self::*[${compact ? 'not(@data-side)' : '@data-side'}]`,
                )
                .waitFor({state: 'attached'});
            }
            assert.ok(await editorNode.evaluate(node => node.isConnected));
            assert.equal(await editor().innerText(), code);
          }
        },
      );
    }
  });
  await auditThemeSearch({feature, fresh});
  await feature('system-colour-mode', async () => {
    await fresh(
      {
        name: 'system-colour-mode',
        layout: 'inspector',
        viewport: {width: 1440, height: 900},
      },
      async ({page, doctor, settings}) => {
        const theme = colour =>
          page.locator(`html[data-cui-theme="${colour}"]`);
        await doctor();
        await page.emulateMedia({colorScheme: 'light'});
        await settings('appearance');
        const mode = page.locator('[data-setting="colour-mode"]');
        await mode.getByRole('radio', {name: /^System/}).press('Space');
        await theme('light').waitFor({state: 'attached'});
        await page.emulateMedia({colorScheme: 'dark'});
        await theme('dark').waitFor({state: 'attached'});
        await mode.getByRole('radio', {name: /^Light/}).press('Space');
        await theme('light').waitFor({state: 'attached'});
        await page.emulateMedia({colorScheme: 'light'});
        await page.emulateMedia({colorScheme: 'dark'});
        await page.evaluate(
          () =>
            new Promise(resolve => {
              requestAnimationFrame(() => requestAnimationFrame(resolve));
            }),
        );
        assert.equal(await theme('light').count(), 1);
      },
    );
  });
}

async function auditThemeSearch({feature, fresh}) {
  await feature('theme-search-field', async () => {
    for (const [width, hasTouch] of [
      [1440, false],
      [390, true],
      [390, false],
    ]) {
      await fresh(
        {
          name: `theme-search-field-${width}-${hasTouch ? 'touch' : 'mouse'}`,
          layout: 'inspector',
          viewport: {width, height: 900},
          hasTouch,
        },
        async ({page, doctor}) => {
          await doctor();
          if (width < 768)
            await page
              .getByRole('button', {name: 'Expand inspector'})
              .press('Space');
          const picker = page.locator('[data-theme-style]:visible').first();
          const search = picker.getByRole('textbox', {
            name: 'Search themes',
            exact: true,
          });
          await search.waitFor();
          const filter = picker.locator('[data-cui="segmentedcontrol"]');
          const [fieldBox, filterBox] = await Promise.all([
            search.boundingBox(),
            filter.boundingBox(),
          ]);
          const height = width < 768 ? 40 : 36;
          assert.equal(
            fieldBox.height,
            height,
            'Theme search uses the full field height',
          );
          assert.equal(
            filterBox.height,
            height,
            'Theme filter aligns with search',
          );
          if (width < 768) {
            const dark = filter.getByRole('tab', {name: 'Dark', exact: true});
            const all = filter.getByRole('tab', {name: 'All', exact: true});
            const darkBox = await dark.boundingBox();
            const center = darkBox.x + darkBox.width / 2;
            for (const y of [filterBox.y + 1, filterBox.y + height - 1]) {
              await all.click();
              if (hasTouch) await page.touchscreen.tap(center, y);
              else await page.mouse.click(center, y);
              assert.equal(await dark.getAttribute('aria-selected'), 'true');
            }
            await all.click();
            assert.equal(
              await search.evaluate(el => getComputedStyle(el).fontSize),
              '16px',
            );
          }
          await search.fill('Dracula');
          const option = picker.getByRole('option', {
            name: 'Dracula Dark theme',
            exact: true,
          });
          await option.waitFor();
          assert.equal(await picker.getByRole('option').count(), 1);
          await search.press('ArrowDown');
          assert.ok(
            await option.evaluate(node => node === document.activeElement),
          );
          await search.focus();
          await search.press('Escape');
          assert.equal(await search.inputValue(), '');
          assert.ok((await picker.getByRole('option').count()) > 1);
          if (width > 768) await verifyThemeFilterMotion(page, filter);
        },
      );
    }
  });
}

async function verifyThemeFilterMotion(page, filter) {
  const dark = filter.getByRole('tab', {name: 'Dark', exact: true});
  const indicator = filter.locator('[data-cui="segmentedcontrol-indicator"]');
  const indicatorMoves = () =>
    indicator.evaluate(element =>
      getComputedStyle(element)
        .transitionDuration.split(',')
        .some(duration => Number.parseFloat(duration) > 0),
    );
  await dark.click();
  assert.ok(await indicatorMoves(), 'The indicator moves on pointer selection');
  await page.keyboard.press('ArrowLeft');
  assert.equal(await indicatorMoves(), false, 'Keyboard selection is instant');
  await page.emulateMedia({reducedMotion: 'reduce'});
  await dark.click();
  assert.equal(
    await indicatorMoves(),
    false,
    'Reduced motion keeps the indicator still',
  );
}
