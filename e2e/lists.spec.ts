import { expect, test } from '@playwright/test';

import { visibleButton } from './helpers';

test.describe('Lists', () => {
  test('tapping an accordion header expands it and collapses the open one', async ({ page }) => {
    await page.goto('/component/accordion');
    // The demo sets each accordion's value as a property, so find them by their header text.
    const accordion = (name: string) =>
      page.locator('ion-accordion').filter({ has: page.getByText(name, { exact: true }) });
    const header = (name: string) => accordion(name).locator('ion-item').first();

    await header('Colors').click();
    await expect(accordion('Colors')).toHaveClass(/accordion-expanded/);
    await expect(accordion('Colors').locator('ion-list ion-item')).toHaveText(['Red', 'Green', 'Blue']);

    await header('Shapes').click();
    await expect(accordion('Shapes')).toHaveClass(/accordion-expanded/);
    await expect(accordion('Colors')).not.toHaveClass(/accordion-expanded/);
  });

  test('the searchbar filters the cities and clearing it shows them all', async ({ page }) => {
    await page.goto('/component/searchbar');
    const cities = page.locator('ion-content ion-item');
    await expect(cities).toHaveCount(37);

    const searchbar = page.locator('ion-searchbar input');
    await searchbar.fill('san');
    await expect(cities).toHaveText(['San Francisco']);

    await searchbar.fill('');
    await expect(cities).toHaveCount(37);
  });

  test('scrolling to the bottom loads more users', async ({ page }) => {
    await page.goto('/component/infinite-scroll');
    const users = page.locator('ion-content ion-item');
    await expect(users).toHaveCount(15);

    // Each load adds 5 users, so keep scrolling until the next batch arrives.
    await expect(async () => {
      await page
        .locator('ion-content')
        .evaluate((content) => (content as HTMLElement & { scrollToBottom: () => Promise<void> }).scrollToBottom());
      await expect(users).toHaveCount(20, { timeout: 1000 });
    }).toPass();
  });

  test('the Toggle button turns reordering on and off', async ({ page }) => {
    await page.goto('/component/reorder');
    const reorderGroup = page.locator('ion-reorder-group');
    await expect(reorderGroup).toHaveJSProperty('disabled', true);

    await visibleButton(page, 'Toggle').click();
    await expect(reorderGroup).toHaveJSProperty('disabled', false);
    await expect(reorderGroup).toHaveClass(/reorder-enabled/);

    await visibleButton(page, 'Toggle').click();
    await expect(reorderGroup).toHaveJSProperty('disabled', true);
  });

  test('dragging an item moves it once reordering is on', async ({ page }) => {
    await page.goto('/component/reorder');
    await visibleButton(page, 'Toggle').click();
    const labels = page.locator('ion-reorder-group ion-item ion-label');
    await expect(labels.first()).toHaveText('Item 1');

    const handle = page.locator('ion-reorder-group ion-item').first().locator('ion-reorder');
    // The handles animate in after reordering is turned on.
    await expect(handle).toBeVisible();
    const from = await handle.boundingBox();
    const to = await page.locator('ion-reorder-group ion-item').nth(2).boundingBox();
    if (!from || !to) {
      throw new Error('The reorder items are not visible');
    }
    await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
    await page.mouse.down();
    // Move in steps so the gesture sees the drag.
    await page.mouse.move(from.x + from.width / 2, to.y + to.height / 2, { steps: 15 });
    await page.mouse.up();

    await expect(labels.nth(0)).toHaveText('Item 2');
    await expect(labels.nth(2)).toHaveText('Item 1');
  });
});
