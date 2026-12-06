import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {
  verifyExportDialog,
  verifyExportNotification,
} from './export-dialog.mjs';

export async function auditExportNotifications({
  feature,
  fresh,
  page,
  editor,
  download,
  out,
}) {
  await feature('export-dialog', () =>
    fresh({name: 'export-dialog', layout: 'inspector'}, fixture =>
      verifyExportDialog(fixture, out),
    ),
  );
  await feature('export-notification', () =>
    verifyExportNotification({page, editor, download}),
  );
  await feature('github-star-prompt', () =>
    fresh(
      {name: 'github-star-prompt', layout: 'inspector'},
      async ({page, context, doctor, download}) => {
        await page.clock.install();
        await context.addInitScript(() => {
          window.starPromptEvents = [];
          window.umami = {track: name => window.starPromptEvents.push(name)};
        });
        const github = 'https://github.com/riccardoperra/codeimage';
        await context.route(github, route => route.fulfill({body: 'GitHub'}));
        await doctor('/', 'editor', 'inspector');
        const action = page.getByRole('button', {name: 'Star on GitHub'});
        const events = () =>
          page.evaluate(() =>
            window.starPromptEvents.filter(name =>
              name.startsWith('github-star-prompt-'),
            ),
          );
        await download('star-prompt-first-export.png');
        assert.equal(await action.count(), 0);
        assert.deepEqual(await events(), []);
        await page.clock.fastForward(30_000);
        await action.waitFor();
        assert.deepEqual(await events(), ['github-star-prompt-shown']);
        const region = page.getByRole('region').filter({has: action});
        const toast = region.getByRole('status').filter({has: action});
        assert.equal(
          await region.evaluate(element => getComputedStyle(element).position),
          'fixed',
          'The toast region overlays the editor',
        );
        assert.equal(
          await toast.evaluate(element => getComputedStyle(element).display),
          'grid',
          'The toast uses CodeUI styling',
        );
        await page.screenshot({
          path: resolve(out, 'github-star-prompt-visible.png'),
        });
        const [popup] = await Promise.all([
          page.waitForEvent('popup'),
          action.click(),
        ]);
        await popup.waitForURL(github);
        await popup.close();
        assert.deepEqual(await events(), [
          'github-star-prompt-shown',
          'github-star-prompt-clicked',
        ]);
        await doctor('/', 'editor', 'inspector');
        await download('star-prompt-next-export.png');
        assert.equal(await action.count(), 0);
        assert.deepEqual(await events(), []);
      },
    ),
  );
  const triggers = {
    copy: async ({page}) => {
      await page.getByRole('button', {name: 'Copy image', exact: true}).click();
      await page.waitForFunction(async () =>
        (await navigator.clipboard.read()).some(item =>
          item.types.includes('image/png'),
        ),
      );
    },
    animate: ({page}) => page.locator('[data-animate-toggle]').click(),
    theme: async ({page, section}) => {
      await section('themes');
      await page
        .getByRole('textbox', {name: 'Search themes', exact: true})
        .fill('Dracula');
      await page
        .getByRole('option', {name: 'Dracula Dark theme', exact: true})
        .click();
    },
  };
  for (const [trigger, run] of Object.entries(triggers)) {
    const name = `github-star-prompt-${trigger}`;
    await feature(name, () =>
      fresh({name, layout: 'inspector'}, async fixture => {
        const {page, doctor} = fixture;
        await page.clock.install();
        await doctor('/', 'editor', 'inspector');
        await page.clock.fastForward(30_000);
        const action = page.getByRole('button', {name: 'Star on GitHub'});
        assert.equal(await action.count(), 0);
        await run(fixture);
        await action.waitFor();
      }),
    );
  }
}
