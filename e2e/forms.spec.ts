import type { Page } from '@playwright/test';
import { expect, test } from '@playwright/test';

import { visibleButton } from './helpers';

// A select on the Select demo, found by its label.
const select = (page: Page, label: string) => page.locator('ion-select').filter({ hasText: label });

test.describe('Forms', () => {
  test('choosing an origin in the alert updates the select', async ({ page }) => {
    await page.goto('/component/select');
    await select(page, 'Origin').click();

    const alert = page.locator('ion-alert');
    await alert.getByRole('radio', { name: 'Chicago (ORD)' }).click();
    await alert.getByRole('button', { name: 'OK' }).click();

    await expect(alert).toHaveCount(0);
    await expect(select(page, 'Origin')).toHaveJSProperty('value', 'chicago');
    await expect(select(page, 'Origin')).toContainText('Chicago (ORD)');
  });

  test('choosing several add-ons updates the multiple select', async ({ page }) => {
    await page.goto('/component/select');
    await select(page, 'Add-ons').click();

    const alert = page.locator('ion-alert');
    await alert.getByRole('checkbox', { name: 'First Class' }).click();
    await alert.getByRole('checkbox', { name: 'Headphones' }).click();
    await alert.getByRole('button', { name: 'OK' }).click();

    await expect(select(page, 'Add-ons')).toHaveJSProperty('value', ['firstclass', 'headphones']);
    await expect(select(page, 'Add-ons')).toContainText('First Class, Headphones');
  });

  test('the popover interface updates the select', async ({ page }) => {
    await page.goto('/component/select');
    await select(page, 'Gender').click();

    const popover = page.locator('ion-popover');
    await popover.getByRole('radio', { name: 'Female' }).click();

    await expect(popover).toHaveCount(0);
    await expect(select(page, 'Gender')).toHaveJSProperty('value', 'f');
  });

  test('the action sheet interface updates the select', async ({ page }) => {
    await page.goto('/component/select');
    await select(page, 'Mute Notifications').click();

    const actionSheet = page.locator('ion-action-sheet');
    await actionSheet.getByRole('radio', { name: 'For 1 Hour' }).click();

    await expect(actionSheet).toHaveCount(0);
    await expect(select(page, 'Mute Notifications')).toHaveJSProperty('value', 'mute_1');
  });

  test('picking a start date updates its datetime button', async ({ page }) => {
    await page.goto('/component/datetime');
    const starts = page.locator('ion-accordion').filter({ hasText: 'Starts' });
    const startButton = starts.locator('ion-datetime-button');
    const startDate = page.locator('ion-datetime#start-date');

    await starts.locator('ion-item').first().click();
    await expect(startDate).toBeVisible();

    // The calendar opens on the current month and also renders the months either side of it.
    const today = new Date();
    await startDate
      .locator(
        `button.calendar-day[data-year="${today.getFullYear()}"][data-month="${today.getMonth() + 1}"][data-day="15"]`,
      )
      .click();

    const month = String(today.getMonth() + 1).padStart(2, '0');
    await expect
      .poll(() => startDate.evaluate((datetime) => (datetime as HTMLElement & { value?: string }).value))
      .toMatch(new RegExp(`^${today.getFullYear()}-${month}-15T`));
    await expect(startButton).toContainText('15');
  });

  test('tapping a segment button selects it', async ({ page }) => {
    await page.goto('/component/segment');
    const segment = page.locator('ion-segment').filter({ visible: true }).first();
    await expect(segment).toHaveJSProperty('value', 'all');

    await segment.locator('ion-segment-button').filter({ hasText: 'Favorites' }).click();
    await expect(segment).toHaveJSProperty('value', 'favorites');
  });

  test('tapping a toggle turns it off', async ({ page }) => {
    await page.goto('/component/toggle');
    const toggle = page.getByRole('switch', { name: 'Blueberry' });
    await expect(toggle).toBeChecked();

    await toggle.click();
    await expect(toggle).not.toBeChecked();
  });

  test('tapping a checkbox checks it and a disabled one stays unchecked', async ({ page }) => {
    await page.goto('/component/checkbox');
    const tyrion = page.getByRole('checkbox', { name: 'Tyrion Lannister' });
    await expect(tyrion).not.toBeChecked();

    await tyrion.click();
    await expect(tyrion).toBeChecked();
    const arya = page.getByRole('checkbox', { name: 'Arya Stark' });
    await expect(arya).toBeDisabled();
    await arya.click({ force: true });
    await expect(arya).not.toBeChecked();
  });

  test('tapping a radio selects it in its group', async ({ page }) => {
    await page.goto('/component/radio');
    const group = page.locator('ion-radio-group').first();
    await expect(group).toHaveJSProperty('value', 'grape');

    await page.getByRole('radio', { name: 'Cherry' }).click();
    await expect(group).toHaveJSProperty('value', 'cherry');
  });

  test('the arrow keys move a range knob', async ({ page }) => {
    await page.goto('/component/range');
    const knob = page.getByRole('slider', { name: 'Brightness' });
    await expect(knob).toHaveAttribute('aria-valuenow', '20');

    await knob.focus();
    await page.keyboard.press('ArrowRight');
    await expect(knob).toHaveAttribute('aria-valuenow', '21');
  });

  test('submitting the Input form shows the account that was created', async ({ page }) => {
    await page.goto('/component/input');
    await page.getByRole('textbox', { name: 'First Name' }).fill('Ada');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Lovelace');
    await visibleButton(page, 'Create account').click();

    const alert = page.getByRole('alertdialog');
    await expect(alert.getByRole('heading', { name: 'Account Created' })).toBeVisible();
    await expect(alert).toContainText('Created account for: Ada Lovelace');

    await alert.getByRole('button', { name: 'OK' }).click();
    await expect(page.locator('ion-alert')).toHaveCount(0);
  });

  test('entering a full code in the Input OTP shows it in a toast and clears the code', async ({ page }) => {
    await page.goto('/component/input-otp');
    const otp = page.locator('ion-input-otp');

    await otp.locator('input').first().click();
    await page.keyboard.type('1234');

    const toast = page.locator('ion-toast');
    await expect(toast).toContainText('Entered OTP: 1234');
    // The demo clears the code once the toast closes.
    await expect(toast).toHaveCount(0);
    await expect(otp).toHaveJSProperty('value', '');
  });
});
