import { expect, test } from '@playwright/test';

import { isIos, visibleButton, visibleTitle } from './helpers';

test.describe('Navigation', () => {
  test('Open Menu shows the menu and Escape closes it', async ({ page }) => {
    await page.goto('/component/menu');
    const menu = page.locator('ion-menu');

    await visibleButton(page, 'Open Menu').click();
    await expect(menu).toBeVisible();
    await expect(menu.locator('ion-title')).toHaveText('Menu');
    await expect(menu.locator('ion-item')).toHaveText(['Home', 'Profile', 'Messages', 'Settings']);

    // The menu only closes on Escape once its open animation has finished.
    await expect(menu).toHaveClass(/show-menu/);
    await expect(async () => {
      await page.keyboard.press('Escape');
      await expect(menu).toBeHidden({ timeout: 1000 });
    }).toPass();
  });

  test('the tab bar switches between the Music, Movies and Games tabs', async ({ page }) => {
    await page.goto('/component/tabs/music');
    await expect(visibleTitle(page)).toHaveText('Music');

    const tabBar = page.locator('ion-tab-bar');
    await tabBar.locator('ion-tab-button').filter({ hasText: 'Movies' }).click();
    await expect(visibleTitle(page)).toHaveText('Movies');
    await expect(page).toHaveURL(/\/component\/tabs\/movies$/);

    await tabBar.locator('ion-tab-button').filter({ hasText: 'Games' }).click();
    await expect(visibleTitle(page)).toHaveText('Games');
    await expect(page).toHaveURL(/\/component\/tabs\/games$/);

    await tabBar.locator('ion-tab-button').filter({ hasText: 'Music' }).click();
    await expect(visibleTitle(page)).toHaveText('Music');
    await expect(page).toHaveURL(/\/component\/tabs\/music$/);
  });

  test('the Navigation demo links to the navigation guide for each framework', async ({ page }) => {
    await page.goto('/component/nav');
    const links = page.locator('ion-list ion-item').filter({ visible: true });

    await expect(links).toHaveText(['Angular Navigation', 'React Navigation', 'Vue Navigation']);
    for (const [index, framework] of ['angular', 'react', 'vue'].entries()) {
      await expect(links.nth(index).locator('a')).toHaveAttribute(
        'href',
        `https://ionicframework.com/docs/${framework}/navigation`,
      );
    }
  });

  test('tapping the collapsed breadcrumbs shows them all', async ({ page }) => {
    await page.goto('/component/breadcrumbs');
    const breadcrumbs = page.locator('ion-breadcrumb').filter({ visible: true });
    // Three show until the collapsed ones are expanded. In md mode each one's text also includes its separator.
    await expect(breadcrumbs).toHaveCount(3);

    await page.getByRole('button', { name: 'Show more breadcrumbs' }).click();
    await expect(breadcrumbs).toHaveText([/Home/, /Electronics/, /Photography/, /Cameras/, /Film/, /35 mm/]);
  });

  test('the Toolbar search button shows a searchbar and Cancel hides it', async ({ page }) => {
    test.skip(isIos(), 'The iOS toolbar shows a segment instead of the search button.');
    await page.goto('/component/toolbar');
    const header = page.locator('ion-header').first();

    await header.locator('ion-buttons[slot="end"] ion-button').click();
    const searchbar = header.locator('ion-searchbar');
    await expect(searchbar).toBeVisible();

    await searchbar.getByRole('button', { name: 'Cancel' }).click();
    await expect(searchbar).toHaveCount(0);
    await expect(header.locator('ion-title')).toHaveText('Toolbar');
  });

  test('the footer button in the Toolbar demo toggles its text', async ({ page }) => {
    await page.goto('/component/toolbar');
    const button = page.locator('#changeText');
    await expect(button).not.toContainText('Toggle');

    await button.click();
    await expect(button).toContainText('Toggle');

    await button.click();
    await expect(button).not.toContainText('Toggle');
  });
});
