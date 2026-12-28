import { test as base, expect, type Page } from '@playwright/test';

/** Every test fails on an error in the console. */
export const test = base.extend<{ consoleErrors: string[] }>({
  consoleErrors: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on('console', (message) => {
        // Headless Firefox reports a page transition it leaves out in a hidden window as an error.
        if (message.type() === 'error' && !message.text().includes('Skipped ViewTransition'))
          errors.push(message.text());
      });
      page.on('pageerror', (error) => errors.push(error.message));
      await use(errors);
      expect(errors).toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };

export const writeUp = '/projects/write-up/';

/** The titles of the projects that are visible in the list. */
export const visibleProjects = (page: Page) => page.locator('#projects li.project h3 a:visible');
