import { expect, test } from '@playwright/test';

import { visibleButton } from './helpers';

test.describe('Overlays', () => {
  test('the action sheet shows the album actions and Cancel closes it', async ({ page }) => {
    await page.goto('/component/action-sheet');
    await visibleButton(page, 'Open Action Sheet').click();

    const actionSheet = page.locator('ion-action-sheet');
    await expect(actionSheet).toBeVisible();
    await expect(actionSheet.locator('.action-sheet-title')).toHaveText('Albums');
    await expect(actionSheet.getByRole('button')).toHaveText([
      'Delete',
      'Share',
      'Play (open modal)',
      'Favorite',
      'Cancel',
    ]);

    await actionSheet.getByRole('button', { name: 'Cancel' }).click();
    await expect(actionSheet).toHaveCount(0);
  });

  test('the alert shows its message and closes when a button is tapped', async ({ page }) => {
    await page.goto('/component/alert');
    await visibleButton(page, 'Open Alert').click();

    const alert = page.getByRole('alertdialog');
    await expect(alert).toBeVisible();
    await expect(alert.getByRole('heading', { name: 'Use this lightsaber?' })).toBeVisible();
    await expect(alert).toContainText('Do you agree to use this lightsaber to do good across the galaxy?');

    await expect(alert.getByRole('button')).toHaveText(['Disagree', 'Agree']);

    await alert.getByRole('button', { name: 'Agree', exact: true }).click();
    await expect(page.locator('ion-alert')).toHaveCount(0);
  });

  test('the loading indicator shows and closes on its own', async ({ page }) => {
    await page.goto('/component/loading');
    await visibleButton(page, 'Open Loading').click();

    const loading = page.locator('ion-loading');
    await expect(loading).toContainText('Please wait...');
    await expect(loading).toBeVisible();
    // The demo dismisses it after 3 seconds.
    await expect(loading).toHaveCount(0, { timeout: 6000 });
  });

  test('the toast shows its message and Close dismisses it', async ({ page }) => {
    await page.goto('/component/toast');
    await visibleButton(page, 'Open Toast').click();

    const toast = page.locator('ion-toast');
    await expect(toast).toBeVisible();
    await expect(toast).toContainText('Paired successfully');

    await toast.getByRole('button', { name: 'Close' }).click();
    await expect(toast).toHaveCount(0);
  });

  for (const button of ['Open Modal', 'Open Card Modal', 'Open Sheet Modal']) {
    test(`${button} shows the contacts and Cancel closes it`, async ({ page }) => {
      await page.goto('/component/modal');
      await visibleButton(page, button).click();

      const modal = page.locator('ion-modal');
      await expect(modal).toBeVisible();
      await expect(modal.locator('ion-title')).toHaveText('Contacts');
      await expect(modal.getByRole('heading', { name: 'Gollum' })).toBeAttached();

      await modal.getByRole('button', { name: 'Cancel' }).click();
      await expect(modal).toHaveCount(0);
    });
  }

  test('the sheet modal opens at its first breakpoint', async ({ page }) => {
    await page.goto('/component/modal');
    await visibleButton(page, 'Open Sheet Modal').click();

    const modal = page.locator('ion-modal');
    await expect(modal).toHaveClass(/modal-sheet/);
    await expect
      .poll(() =>
        modal.evaluate((el) =>
          (el as HTMLElement & { getCurrentBreakpoint: () => Promise<number> }).getCurrentBreakpoint(),
        ),
      )
      .toBe(0.2);
  });

  for (const trigger of ['the Open Popover button', 'the toolbar button']) {
    test(`the popover opens from ${trigger} and closes on the backdrop`, async ({ page }) => {
      await page.goto('/component/popover');
      if (trigger === 'the toolbar button') {
        await page.locator('ion-header ion-buttons[slot="end"] ion-button').filter({ visible: true }).click();
      } else {
        await visibleButton(page, 'Open Popover').click();
      }

      const popover = page.locator('ion-popover');
      await expect(popover).toBeVisible();
      await expect(popover.locator('ion-item')).toHaveText(['Learn Ionic', 'Documentation', 'Showcase', 'GitHub Repo']);

      await popover.locator('ion-backdrop').click({ position: { x: 5, y: 5 } });
      await expect(popover).toHaveCount(0);
    });
  }

  test('the picker opens in a modal and Done closes it', async ({ page }) => {
    await page.goto('/component/picker');
    await expect(page.locator('ion-content ion-picker ion-picker-column').first()).toHaveJSProperty('value', 'Dog');

    await visibleButton(page, 'Open Picker in a Modal').click();
    const modal = page.locator('ion-modal');
    await expect(modal).toBeVisible();
    await expect(modal.locator('ion-picker-column')).toHaveCount(2);
    await expect(modal.locator('ion-picker-column').nth(1).locator('ion-picker-column-option')).toHaveText([
      'Tomato',
      'Avocado',
      'Onion',
      'Potato',
      'Artichoke',
    ]);

    await modal.getByRole('button', { name: 'Done' }).click();
    await expect(modal).toBeHidden();
  });
});
