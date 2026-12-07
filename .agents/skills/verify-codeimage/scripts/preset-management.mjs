import assert from 'node:assert/strict';

export async function auditPresetManagement({page, doctor, editor}, stored) {
  await doctor('/', 'editor', 'studio');
  await page.getByRole('button', {name: 'Presets', exact: true}).click();
  await page
    .getByRole('button', {name: 'Add preset', exact: true})
    .first()
    .click();
  const add = page.getByRole('dialog', {
    name: 'Add a new preset',
    exact: true,
  });
  await add.getByRole('textbox').fill('Managed preset');
  await add.getByRole('button', {name: 'Confirm', exact: true}).click();
  const item = name => page.locator('li').filter({hasText: name});
  const presetMenu = name =>
    item(name).getByRole('button', {name: 'Preset menu', exact: true});
  const focused = page.locator(':focus');
  await presetMenu('Managed preset').click();
  await page.getByRole('menuitem', {name: 'Rename', exact: true}).click();
  const rename = page.getByRole('dialog', {
    name: 'Rename preset',
    exact: true,
  });
  await rename.getByRole('textbox').and(focused).waitFor();
  await page.keyboard.press('Escape');
  await rename.waitFor({state: 'detached'});
  await presetMenu('Managed preset').and(focused).waitFor();
  await presetMenu('Managed preset').click();
  await page.getByRole('menuitem', {name: 'Rename', exact: true}).click();
  await rename.getByRole('textbox').fill('Renamed preset');
  await rename.getByRole('button', {name: 'Confirm', exact: true}).click();
  await item('Renamed preset').waitFor();
  await item('Managed preset').waitFor({state: 'hidden'});
  let savedPreset;
  for (let i = 0; i < 50; i++) {
    savedPreset = (await stored(page, 'presets'))?.find(
      preset => preset.name === 'Renamed preset',
    );
    if (savedPreset) break;
    await page.waitForTimeout(100);
  }
  assert.ok(savedPreset, 'renamed preset persisted');
  await presetMenu('Renamed preset').click();
  await page.getByRole('menuitem', {name: 'Delete', exact: true}).click();
  const confirm = page.getByRole('alertdialog', {
    name: 'Delete preset',
    exact: true,
  });
  await confirm
    .getByRole('button', {name: 'Close', exact: true})
    .and(focused)
    .waitFor();
  await page.keyboard.press('Escape');
  await confirm.waitFor({state: 'detached'});
  await presetMenu('Renamed preset').and(focused).waitFor();
  await presetMenu('Renamed preset').click();
  await page.getByRole('menuitem', {name: 'Delete', exact: true}).click();
  await confirm.getByRole('button', {name: 'Confirm', exact: true}).click();
  await item('Renamed preset').waitFor({state: 'hidden'});
  const deleted = async () =>
    !(await stored(page, 'presets'))?.some(
      preset => preset.id === savedPreset.id,
    );
  for (let i = 0; i < 50 && !(await deleted()); i++)
    await page.waitForTimeout(100);
  assert.ok(await deleted(), 'preset deletion persisted before reload');
  await page.reload();
  await editor().waitFor();
  await page.getByRole('button', {name: 'Presets', exact: true}).click();
  assert.equal(await item('Renamed preset').count(), 0);
}
