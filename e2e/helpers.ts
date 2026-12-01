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

// The Ionic components that have no styles of their own.
const componentsWithoutStyles = ['ion-reorder-group', 'ion-route', 'ion-router'];

// The Ionic components on the page whose styles didn't load. One that hasn't hydrated yet counts as unstyled,
// so a poll waits for it. A shadow component keeps its styles in its shadow root. A scoped one gets an
// sc-<tag>-<mode>-h class, and Stencil adds its styles to the document. Stencil also adds the styles of the
// rest to the document, and they start with a selector for the tag.
export const unstyledComponents = (page: Page): Promise<string[]> =>
  page.evaluate((withoutStyles) => {
    const documentCss = Array.from(document.styleSheets)
      .flatMap((sheet) => Array.from(sheet.cssRules, (rule) => rule.cssText))
      .join('\n');
    const unstyled = new Set<string>();
    for (const element of Array.from(document.querySelectorAll('*'))) {
      const tag = element.localName;
      if (!tag.startsWith('ion-') || withoutStyles.includes(tag)) {
        continue;
      }
      if (!element.classList.contains('hydrated')) {
        unstyled.add(tag);
        continue;
      }
      const shadowRoot = element.shadowRoot;
      if (shadowRoot) {
        const sheets = [
          ...shadowRoot.adoptedStyleSheets,
          ...Array.from(shadowRoot.querySelectorAll('style'), (style) => style.sheet),
        ];
        if (!sheets.some((sheet) => sheet && sheet.cssRules.length > 0)) {
          unstyled.add(tag);
        }
        continue;
      }
      const scopedClass = Array.from(element.classList).find((name) => /^sc-ion-.+-h$/.test(name));
      if (scopedClass) {
        if (!documentCss.includes(`.${scopedClass}`)) {
          unstyled.add(tag);
        }
      } else if (!new RegExp(`(^|\\n)${tag}[^\\w-]`).test(documentCss)) {
        unstyled.add(tag);
      }
    }
    return Array.from(unstyled).sort();
  }, componentsWithoutStyles);

// A button shown on the current page, found by its accessible name.
export const visibleButton = (page: Page, name: string): Locator =>
  page.getByRole('button', { name, exact: true }).filter({ visible: true });
