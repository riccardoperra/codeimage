import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {verifyShowcaseAction} from './audit-line-marks-news.mjs';

export async function auditWhatsNew({base, out, feature, fresh}) {
  await feature('whats-new-coachmark', () =>
    fresh(
      {name: 'whats-new-coachmark', layout: 'inspector'},
      async ({page, doctor}) => {
        page.setDefaultTimeout(10000);
        await doctor();
        await page.locator('[data-settings-trigger]').click();
        await page.locator('[data-settings-section="experiments"]').click();
        const settings = page.getByRole('alertdialog', {
          name: /^Settings\b/,
        });
        await settings
          .locator('[data-news-dot="layouts"] button')
          .press('Enter');
        const coachmark = settings.getByRole('dialog').filter({
          has: page.getByRole('button', {name: 'Got it', exact: true}),
        });
        await coachmark.and(page.locator(':focus-within')).waitFor();
        await page.keyboard.press('Escape');
        await coachmark.waitFor({state: 'hidden'});
        await settings.and(page.locator(':focus-within')).waitFor();
      },
    ),
  );
  await feature('whats-new-tooltip-escape', () =>
    fresh(
      {
        name: 'whats-new-tooltip-escape',
        layout: 'inspector',
        viewport: {width: 1440, height: 900},
      },
      async ({page}) => {
        await page.goto(base);
        const dialog = page.getByRole('dialog', {
          name: "What's new",
          exact: true,
        });
        const label = "Minimize what's new";
        const minimize = dialog.getByRole('button', {name: label, exact: true});
        await dialog
          .getByRole('heading', {name: "What's new", exact: true})
          .waitFor();
        await minimize.hover();
        const tooltip = page.getByRole('tooltip').filter({hasText: label});
        await tooltip.waitFor();
        await minimize.press('Escape');
        await tooltip.waitFor({state: 'hidden'});
        assert.ok(await dialog.isVisible());
        assert.ok(
          await minimize.evaluate(node => node === document.activeElement),
        );
        await page.keyboard.press('Escape');
        await dialog.waitFor({state: 'hidden'});
        await page.locator('[data-whats-new-trigger]:focus').waitFor();
      },
    ),
  );
  await feature('whats-new-nudge', () =>
    fresh(
      {
        name: 'whats-new-nudge',
        layout: 'inspector',
        viewport: {width: 1440, height: 900},
      },
      async ({page}) => {
        const ready = () =>
          page.locator('.cm-content[contenteditable="true"]').waitFor();
        await page.goto(base, {waitUntil: 'domcontentloaded'});
        await ready();
        const sheet = page.locator('[data-whats-new="showcase"]');
        await verifyShowcaseAction(sheet);
        await page
          .getByRole('button', {name: "Minimize what's new", exact: true})
          .click();
        await sheet.waitFor({state: 'hidden'});
        const nudge = page.locator('[data-whats-new="nudge"]');
        await nudge.waitFor();
        await page.screenshot({
          path: resolve(out, 'whats-new-nudge-collapsed.png'),
        });
        await nudge.getByRole('button', {name: 'See', exact: true}).click();
        const step = n =>
          nudge
            .getByRole('img', {name: new RegExp(`^Step ${n} of \\d+$`)})
            .waitFor();
        await step(1);
        await nudge.getByRole('button', {name: 'Next', exact: true}).click();
        await step(2);
        await page.screenshot({path: resolve(out, 'whats-new-nudge.png')});
        await nudge
          .getByRole('button', {name: "Dismiss what's new", exact: true})
          .click();
        await nudge.waitFor({state: 'hidden'});
        const dismissed = () =>
          page.evaluate(
            () =>
              new Promise(done => {
                const open = indexedDB.open('keyval-store');
                open.onerror = () => done([]);
                open.onsuccess = () => {
                  const db = open.result;
                  const read = db
                    .transaction('keyval')
                    .objectStore('keyval')
                    .get('whats-new');
                  read.onsuccess = () => {
                    db.close();
                    done(read.result?.dismissed ?? []);
                  };
                  read.onerror = () => {
                    db.close();
                    done([]);
                  };
                };
              }),
          );
        const until = Date.now() + 5000;
        while ((await dismissed()).length === 0) {
          assert.ok(Date.now() < until, 'the dismissal reaches IndexedDB');
          await page.waitForTimeout(100);
        }
        await page.reload({waitUntil: 'domcontentloaded'});
        await ready();
        await page.waitForTimeout(3000);
        assert.equal(
          await page
            .locator('[data-whats-new="showcase"], [data-whats-new="nudge"]')
            .count(),
          0,
          'a dismissed announcement stays away after a reload',
        );
      },
    ),
  );
}
