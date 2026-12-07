import assert from 'node:assert/strict';

export async function auditColourModes({
  feature,
  fresh,
  page,
  settings,
  closeSettings,
  doctor,
  shot,
}) {
  await feature('obsidian-colour-mode', async () => {
    const palette = page.locator(
      'html[data-cui-theme="dark"][data-cui-palette="obsidian"]',
    );
    const mode = page.getByRole('radiogroup', {
      name: 'Colour mode',
      exact: true,
    });
    const obsidian = mode.getByRole('radio', {name: /^Obsidian/});
    const dialog = page.getByRole('alertdialog').filter({has: mode});
    const viewport = page.viewportSize();

    try {
      await page.emulateMedia({colorScheme: 'light'});
      await settings('appearance');
      assert.equal(
        await mode.evaluate(element => getComputedStyle(element).display),
        'grid',
        'Settings use the CodeUI card stylesheet',
      );
      await obsidian.press('Space');
      await palette.waitFor({state: 'attached'});
      assert.equal(
        await dialog.evaluate(el => getComputedStyle(el).backgroundColor),
        'rgb(17, 17, 17)',
      );
      assert.equal(
        await page
          .locator('body')
          .evaluate(el => getComputedStyle(el).backgroundColor),
        'rgb(0, 0, 0)',
      );
      await shot('obsidian-settings');
      await closeSettings();
      await shot('obsidian-editor');

      await doctor('/');
      await palette.waitFor({state: 'attached'});
      await settings('appearance');
      assert.ok(
        await obsidian.isChecked(),
        'Obsidian is selected after reload',
      );
      await page.setViewportSize({width: 390, height: 844});
      await obsidian.scrollIntoViewIfNeeded();
      await shot('obsidian-settings-phone');
      await mode.getByRole('radio', {name: /^System/}).press('Space');
      await page
        .locator('html[data-cui-theme="light"]:not([data-cui-palette])')
        .waitFor({state: 'attached'});
      await closeSettings();
      await page.setViewportSize(viewport);
      await page.keyboard.press('ControlOrMeta+k');
      const search = page.getByRole('combobox', {
        name: 'Search themes and options',
        exact: true,
      });
      await search.fill('Colour mode: Obsidian');
      await search.press('Enter');
      await palette.waitFor({state: 'attached'});
    } finally {
      await page.setViewportSize(viewport);
      await page.emulateMedia({colorScheme: null});
      await doctor('/');
      await settings('appearance');
      await mode.getByRole('radio', {name: /^Dark/}).press('Space');
      await closeSettings();
    }
  });
  await feature('dashboard-colour-mode', () =>
    fresh(
      {name: 'dashboard-colour-mode', layout: 'inspector'},
      async ({page, doctor}) => {
        await doctor();
        await page
          .getByRole('button', {name: 'Sign in with GitHub', exact: true})
          .click();
        await page.getByRole('button', {name: 'Menu', exact: true}).click();
        await page
          .getByRole('menuitem', {name: 'Settings', exact: true})
          .click();
        const mode = page.getByRole('radiogroup', {
          name: 'Colour mode',
          exact: true,
        });
        await mode
          .getByRole('radio', {name: 'Obsidian', exact: true})
          .press('Space');
        await page
          .locator('html[data-cui-theme="dark"][data-cui-palette="obsidian"]')
          .waitFor({state: 'attached'});
        await shot('obsidian-dashboard-settings');
      },
    ),
  );
  await auditSettings({feature, page, settings, closeSettings});
}

async function auditSettings({feature, page, settings, closeSettings}) {
  await feature('settings', async () => {
    await settings('appearance');
    await page
      .locator('[data-setting=panel-side]')
      .getByRole('tab', {name: 'Left', exact: true})
      .click();
    await closeSettings();
    assert.ok(
      (
        await page
          .getByRole('complementary', {name: 'Image inspector', exact: true})
          .boundingBox()
      ).x < 500,
    );
    await settings('appearance');
    await page
      .locator('[data-setting=panel-side]')
      .getByRole('tab', {name: 'Right', exact: true})
      .click();
    await page
      .getByRole('textbox', {name: 'Search settings', exact: true})
      .fill('quality');
    await closeSettings();
    await settings('general');
    assert.equal(
      await page
        .getByRole('textbox', {name: 'Search settings', exact: true})
        .inputValue(),
      '',
    );
    await closeSettings();
    await settings('general');
    await page
      .locator('[data-setting=language]')
      .getByRole('tab', {name: 'Italian', exact: true})
      .click();
    assert.equal(
      await page.locator('[data-setting=language] [id$="-title"]').innerText(),
      'Lingua',
    );
    await page
      .locator('[data-setting=language]')
      .getByRole('tab', {name: 'Inglese', exact: true})
      .click();
    await closeSettings();
    await page.keyboard.press('ControlOrMeta+k');
    const search = page.getByRole('combobox', {
      name: 'Search themes and options',
      exact: true,
    });
    await search.fill('Dracula');
    await search.press('Enter');
    await search.waitFor({state: 'hidden'});
  });
}
