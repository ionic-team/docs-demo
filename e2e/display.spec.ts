import { expect, test } from '@playwright/test';

import { visibleButton } from './helpers';

test.describe('Display', () => {
  test('the Content buttons scroll to the bottom and back to the top', async ({ page }) => {
    await page.goto('/component/content');
    const lastItem = page.locator('ion-content ion-item').filter({ hasText: 'Item 29' });
    await expect(lastItem).not.toBeInViewport();

    await visibleButton(page, 'Scroll To Bottom').click();
    await expect(lastItem).toBeInViewport();

    await visibleButton(page, 'Scroll To Top').last().click();
    await expect(visibleButton(page, 'Scroll To Bottom')).toBeInViewport();
    await expect(lastItem).not.toBeInViewport();
  });

  test('the Icons segment switches between the outline, filled and sharp icons', async ({ page }) => {
    await page.goto('/component/icons');
    const heart = page.locator('ion-content ion-icon').filter({ visible: true }).nth(7);
    const segment = page.locator('ion-segment').filter({ visible: true });
    await expect(heart).toHaveJSProperty('name', 'heart');

    await segment.locator('ion-segment-button').filter({ hasText: 'Outline' }).click();
    await expect(heart).toHaveJSProperty('name', 'heart-outline');

    await segment.locator('ion-segment-button').filter({ hasText: 'Sharp' }).click();
    await expect(heart).toHaveJSProperty('name', 'heart-sharp');

    await segment.locator('ion-segment-button').filter({ hasText: 'Filled' }).click();
    await expect(heart).toHaveJSProperty('name', 'heart');
  });

  test('the add button increases the determinate progress bar', async ({ page }) => {
    await page.goto('/component/progress');
    const list = page.locator('ion-list').filter({ hasText: 'Control Determinate' });
    const bar = list.locator('ion-progress-bar');
    const value = () => bar.evaluate((el) => (el as HTMLElement & { value: number }).value);
    expect(await value()).toBeCloseTo(0.1);

    await list.locator('ion-list-header ion-button').click();
    await expect.poll(value).toBeCloseTo(0.2);
  });

  test('the Skeleton Text Toggle button swaps the placeholders for the albums', async ({ page }) => {
    await page.goto('/component/skeleton-text');
    const skeleton = page.locator('#skeleton');
    const albums = page.locator('#data');
    await expect(skeleton).toBeVisible();
    await expect(albums).toBeHidden();

    await visibleButton(page, 'Toggle').click();
    await expect(albums).toBeVisible();
    await expect(albums.getByRole('heading', { name: 'Abbey Road' })).toBeVisible();
    await expect(skeleton).toBeHidden();

    await visibleButton(page, 'Toggle').click();
    await expect(skeleton).toBeVisible();
    await expect(albums).toBeHidden();
  });

  test('tapping the top floating action button opens and closes its list', async ({ page }) => {
    await page.goto('/component/fab');
    const fab = page.locator('ion-fab').first();
    const list = fab.locator('ion-fab-list');
    await expect(list).not.toHaveClass(/fab-list-active/);

    await fab.locator('> ion-fab-button').click();
    await expect(list).toHaveClass(/fab-list-active/);
    await expect(list.locator('ion-fab-button')).toHaveCount(3);

    await fab.locator('> ion-fab-button').click();
    await expect(list).not.toHaveClass(/fab-list-active/);
  });
});
