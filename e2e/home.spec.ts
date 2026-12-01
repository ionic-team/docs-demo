import { expect, test } from '@playwright/test';

import { demos, trackErrors, visibleTitle } from './helpers';

test.describe('Home', () => {
  test('lists every demo', async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto('/');

    const items = page.locator('ion-list.home-list ion-item');
    await expect(items.locator('ion-label')).toHaveText(demos.map((demo) => demo.name));
    for (const [index, demo] of demos.entries()) {
      // ion-item renders its href on the link inside it.
      await expect(items.nth(index).locator('a')).toHaveAttribute('href', demo.path);
    }
    expect(errors).toEqual([]);
  });

  test('tapping a demo opens it and the back button returns home', async ({ page }) => {
    await page.goto('/');

    await page.locator('ion-list.home-list ion-item').filter({ hasText: 'Alert' }).click();
    await expect(page).toHaveURL(/\/component\/alert$/);
    await expect(visibleTitle(page)).toHaveText('Alert');

    await page.locator('ion-back-button').filter({ visible: true }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(visibleTitle(page)).toHaveText('Ionic Framework');
  });

  test('the Dark Mode toggle switches the dark palette on and off', async ({ page }) => {
    await page.goto('/');
    const html = page.locator('html');
    const toggle = page.getByRole('switch', { name: 'Dark Mode' });

    await expect(html).not.toHaveClass(/ion-palette-dark/);
    await toggle.click();
    await expect(html).toHaveClass(/ion-palette-dark/);
    await toggle.click();
    await expect(html).not.toHaveClass(/ion-palette-dark/);
  });
});
