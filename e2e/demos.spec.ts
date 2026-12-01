import { expect, test } from '@playwright/test';

import { demos, isIos, trackErrors, unstyledComponents, visibleTitle } from './helpers';

test.describe('Demos', () => {
  for (const demo of demos) {
    test(`the ${demo.name} demo loads with its styles and without errors`, async ({ page }) => {
      const errors = trackErrors(page);

      await page.goto(demo.path);

      await expect(visibleTitle(page)).toHaveText(demo.title);
      await expect(page.locator('html')).toHaveClass(isIos() ? /\bios\b/ : /\bmd\b/);
      // Each demo renders inside ion-content, so check that it isn't an empty page.
      await expect(page.locator('ion-content').filter({ visible: true }).first().locator(':scope > *')).not.toHaveCount(
        0,
      );
      // Catches components that render without their styles, which a build-tool update can cause.
      await expect.poll(() => unstyledComponents(page)).toEqual([]);
      expect(errors).toEqual([]);
    });
  }
});
