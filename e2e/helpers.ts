import type { Locator, Page } from '@playwright/test';
import { test } from '@playwright/test';

import { getComponents } from '../src/utils/component-utils';

// The iOS mode project runs the demos with an iPhone user agent, the other one in md mode.
export const isIos = (): boolean => test.info().project.name === 'Mobile Chrome (iOS mode)';

// The demos whose page title isn't the name the home page lists them under.
const titles: Record<string, string> = {
  menu: 'Home',
  progress: 'Progress',
  tabs: 'Music',
};

// Every demo listed on the home page, with the URL it opens and the title its page shows.
export const demos = getComponents().map(({ id, name }) => ({
  id,
  name,
  path: id === 'tabs' ? '/component/tabs/music' : `/component/${id}`,
  title: titles[id] ?? name,
}));

// Ionic keeps the pages it has shown in the DOM (hidden), so only look at visible elements.
export const visibleTitle = (page: Page): Locator =>
  page.locator('ion-header ion-title').filter({ visible: true }).first();

// Collects uncaught errors and console errors while a test runs.
export const trackErrors = (page: Page): string[] => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') {
      errors.push(message.text());
    }
  });
  return errors;
};
