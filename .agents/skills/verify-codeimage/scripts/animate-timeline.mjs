import assert from 'node:assert/strict';
import {createTimelineJourney} from './animate-timeline-journey.mjs';
import {
  reloadJourney,
  exportScriptJourney,
} from './animate-script-journeys.mjs';
import {badgesJourney} from './animate-script-badges.mjs';

export function animateTimelineCases({fresh, out}) {
  const journey = createTimelineJourney({fresh, out});
  const tabs = journey(
    'animate-tabs-timeline',
    async ({page, holds, count, editor, screenshot}) => {
      await count(1);
      assert.equal(
        await page.locator('[data-bar-mode="transport"]').count(),
        1,
      );
      assert.equal(
        await page
          .locator('[data-animate-toggle]')
          .getAttribute('aria-pressed'),
        'true',
      );
      const counts = [];
      for (let n = 1; n <= 3; n++) {
        if (n > 1) {
          await page
            .locator('[data-timeline] [data-animation-add-tab]')
            .click();
          await editor().fill(`const tab${n} = ${n};`);
        }
        await count(n);
        counts.push(await holds().count());
        await screenshot(`${n}-tabs`);
        await page.locator('[data-animate-toggle]').click();
        await page.locator('[data-animate-toggle]').click();
        await count(n);
      }
      await page
        .locator('[data-timeline-layout-toggle]')
        .getByRole('tab')
        .nth(1)
        .click();
      await page.locator('[data-timeline="outline"]').waitFor();
      await count(3);
      await screenshot('list');
      await page
        .locator('[data-timeline-layout-toggle]')
        .getByRole('tab')
        .first()
        .click();
      await page.locator('[data-timeline="filmstrip"]').waitFor();
      return {counts, layouts: ['filmstrip', 'outline']};
    },
  );
  const script = scriptJourney(journey);
  const transition = journey(
    'animate-transition-popover',
    async ({page, chips, addStep, screenshot}) => {
      await addStep();
      const chip = chips().first();
      for (const key of ['Enter', 'Space']) {
        await chip.focus();
        await chip.press(key);
        const popover = page.getByRole('dialog', {name: 'Easing', exact: true});
        await popover.waitFor();
        assert.ok(
          await popover.evaluate(element =>
            getComputedStyle(element)
              .getPropertyValue('--cui-popover-content-background')
              .trim(),
          ),
        );
        await screenshot(key.toLowerCase());
        await popover.locator('input').first().focus();
        await page.keyboard.press('Escape');
        assert.ok(await popover.isVisible());
        await popover.getByRole('button', {name: 'Play transition'}).focus();
        await page.keyboard.press('Escape');
        await popover.waitFor({state: 'hidden'});
        await page.waitForFunction(() =>
          document.activeElement?.matches(
            '[data-animation-segment][data-kind="transition"]',
          ),
        );
        assert.equal(
          await chip.evaluate(element => element === document.activeElement),
          true,
        );
      }
      return {keys: ['Enter', 'Space'], focusReturned: true};
    },
  );
  const done = journey('animate-mode-done', async ({page}) => {
    await page.locator('[data-animate-mode]').waitFor();
    await page.locator('[data-animate-done]').click();
    await page.locator('[data-animate-panel]').waitFor({state: 'hidden'});
    assert.equal(
      await page.locator('[data-animate-toggle]').getAttribute('aria-pressed'),
      'false',
    );
    await page.locator('[data-animate-toggle]').focus();
    await page.locator('[data-animate-toggle]').press('Enter');
    await page.locator('[data-animate-mode]').waitFor();
    await page.locator('[data-animate-toggle]').press('Escape');
    await page.locator('[data-animate-panel]').waitFor({state: 'hidden'});
    return {done: true, escape: true};
  });
  const reload = reloadJourney(journey, out);
  const phone = phoneJourney(journey);
  const exportScript = exportScriptJourney(journey, out);
  return [
    ['animate-tabs-timeline', tabs],
    ['animate-script-editing', script],
    ['animate-transition-popover', transition],
    ['animate-mode-done', done],
    ['animate-script-reload', reload],
    ['animate-phone-timeline', phone],
    ['animate-script-export', exportScript],
    ['animate-script-badges', badgesJourney(journey)],
    ['animate', tabs],
    ['animate-phone', phone],
    ['animate-focus', transition],
    ['animate-geometry', tabs],
    ['animate-followups', script],
  ];
}

function phoneJourney(journey) {
  return journey(
    'animate-phone-timeline',
    async ({page, holds, chips, addStep, count, screenshot}) => {
      await page.locator('[data-timeline="outline"]').waitFor();
      await count(1);
      assert.equal(
        await page.locator('[data-timeline="filmstrip"]').count(),
        0,
      );
      await holds().first().click();
      const sheet = page.locator('[data-animation-step-sheet]');
      await sheet.waitFor();
      await screenshot('sheet');
      await sheet
        .getByRole('button', {name: 'Close step settings', exact: true})
        .click();
      await sheet.waitFor({state: 'hidden'});
      await addStep();
      await sheet
        .getByRole('button', {name: 'Close step settings', exact: true})
        .click();
      await sheet.waitFor({state: 'hidden'});
      const chip = chips().first();
      await chip.click();
      const popover = page.getByRole('dialog', {name: 'Easing', exact: true});
      await popover.waitFor();
      assert.equal(await popover.getAttribute('aria-modal'), 'true');
      await screenshot('easing');
      await page.keyboard.press('Escape');
      await popover.waitFor({state: 'hidden'});
      await chip.and(page.locator(':focus')).waitFor();
      return {layout: 'outline', sheet: true, modalEasing: true};
    },
    {width: 390, height: 844},
  );
}

function scriptJourney(journey) {
  return journey(
    'animate-script-editing',
    async ({page, editor, holds, addStep, count, screenshot}) => {
      await addStep();
      await count(2);
      const firstId = await holds().first().getAttribute('data-step-id');
      await editor().focus();
      await page.keyboard.press('ControlOrMeta+Home');
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('Shift+ArrowDown');
      await page.locator('[data-script-action="enter"]').click();
      await page.locator('[data-animate-aid="line"]').first().waitFor();
      await screenshot('enter');
      await addStep();
      await count(3);
      const lastId = await holds().last().getAttribute('data-step-id');
      const step = holds().nth(1);
      await step.click();
      const anchor = await step.evaluate(element => {
        const {left, top, width, height} = element.getBoundingClientRect();
        return {x: left + width / 2, y: top + height / 2};
      });
      await page.mouse.click(anchor.x, anchor.y, {button: 'right'});
      const menu = page.getByRole('menu', {
        name: 'More step actions',
        exact: true,
      });
      await menu.waitFor();
      await page.waitForFunction(({x, y}) => {
        const rect = document
          .querySelector('[data-animation-steps-menu]')
          ?.getBoundingClientRect();
        return (
          rect &&
          Math.abs(rect.right - x) < 3 &&
          Math.abs(rect.bottom + 6 - y) < 3
        );
      }, anchor);
      await screenshot('menu');
      assert.notEqual(
        await menu.evaluate(
          element => getComputedStyle(element).backgroundColor,
        ),
        'rgba(0, 0, 0, 0)',
        'The step menu uses the CodeUI surface background',
      );
      await page.keyboard.press('Escape');
      await menu.waitFor({state: 'hidden'});
      const trigger = page.getByRole('button', {name: 'More step actions'});
      const focused = page.locator(':focus');
      await step.and(focused).waitFor();
      await trigger.press('ArrowUp');
      await menu
        .getByRole('menuitem', {name: 'Add a tab at the end', exact: true})
        .and(focused)
        .waitFor();
      await page.keyboard.press('Escape');
      await menu.waitFor({state: 'hidden'});
      await trigger.and(focused).waitFor();
      await page.keyboard.press('ArrowDown');
      await menu
        .getByRole('menuitem', {name: 'Remove step', exact: true})
        .and(focused)
        .waitFor();
      await page.keyboard.press('Enter');
      await count(2);
      assert.deepEqual(
        await holds().evaluateAll(items =>
          items.map(item => item.dataset.stepId),
        ),
        [firstId, lastId],
      );
      assert.equal(
        await holds().first().getAttribute('aria-pressed'),
        'true',
        'selection follows the surviving previous id',
      );
      return {firstId, lastId, removedMiddle: true};
    },
  );
}
