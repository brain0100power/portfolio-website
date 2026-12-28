import type { Page } from '@playwright/test';
import { expect, test, visibleProjects } from './fixtures.ts';

const heading = (page: Page) => page.locator('#projects-title');
const pager = (page: Page) => page.getByRole('navigation', { name: 'Pages of projects' });
/** A value on `window` survives only as long as no other document is loaded. */
const mark = (page: Page) => page.evaluate(() => Object.assign(window, { stayed: true }));
const stayed = (page: Page) => page.evaluate(() => 'stayed' in window);

// The hidden comma counts as its own box, so browsers put a space before it.
const secondPage = /^Projects ?, page 2 of 3$/;

async function expectPage(page: Page, number: number, projects: number) {
  await expect(visibleProjects(page)).toHaveCount(projects);
  await expect(pager(page)).toHaveCount(1);
  await expect(pager(page).locator('[aria-current="page"]')).toHaveText(`Page ${number}`);
}

test('a click changes the list in place, moves focus to the heading and brings it into view', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 700 });
  await page.goto('/');
  await mark(page);
  await expectPage(page, 1, 4);
  await expect(pager(page).getByRole('link', { name: 'Page 2' })).toHaveAttribute('href', '/?projects=2');

  await pager(page).getByRole('link', { name: 'Next' }).click();
  await expectPage(page, 2, 4);
  await expect(page).toHaveURL(/\/\?projects=2$/);
  await expect(heading(page)).toBeFocused();
  await expect(heading(page)).toHaveAccessibleName(secondPage);
  await expect(heading(page)).toBeInViewport();

  await pager(page).getByRole('link', { name: 'Page 3' }).click();
  await expectPage(page, 3, 2);
  await pager(page).getByRole('link', { name: 'Page 1' }).click();
  await expectPage(page, 1, 4);
  await expect(page).toHaveURL(/\/$/);
  expect(await stayed(page)).toBe(true);
});

test('the keyboard switches pages too', async ({ page }) => {
  await page.goto('/');
  await mark(page);
  await pager(page).getByRole('link', { name: 'Page 2' }).focus();
  await page.keyboard.press('Enter');
  await expectPage(page, 2, 4);
  await expect(heading(page)).toBeFocused();
  expect(await stayed(page)).toBe(true);
});

test('back and forward work', async ({ page }) => {
  await page.goto('/');
  await mark(page);
  await pager(page).getByRole('link', { name: 'Page 2' }).click();
  await pager(page).getByRole('link', { name: 'Page 3' }).click();
  await page.goBack();
  await expectPage(page, 2, 4);
  await page.goBack();
  await expectPage(page, 1, 4);
  await page.goForward();
  await expectPage(page, 2, 4);
  expect(await stayed(page)).toBe(true);
});

test('an address shows its page from the first paint, also after a reload', async ({ page }) => {
  // Notes what is visible at the moment each list appears, long before any module script runs.
  await page.addInitScript(() => {
    const seen: Record<string, string> = {};
    Object.assign(window, { seen });
    new MutationObserver(() => {
      for (const list of document.querySelectorAll<HTMLElement>('.project-page')) {
        seen[list.dataset.projectsPage!] ??= getComputedStyle(list).display;
      }
    }).observe(document, { childList: true, subtree: true });
  });
  await page.goto('/?projects=2');
  expect(await page.evaluate(() => (window as unknown as { seen: unknown }).seen)).toEqual({
    1: 'none',
    2: 'block',
    3: 'none',
  });
  await page.reload();
  await expectPage(page, 2, 4);
  await expect(heading(page)).toHaveAccessibleName(secondPage);
});

for (const value of ['99', '0', '-1', '2.5', 'two', '']) {
  test(`the invalid page '${value}' shows page 1`, async ({ page }) => {
    await page.goto(`/?projects=${value}`);
    await expectPage(page, 1, 4);
  });
}

test('a project page leads back to the page it was opened from', async ({ page }) => {
  await page.goto('/?projects=3');
  await visibleProjects(page).first().click();
  await expect(page).toHaveURL(/\/projects\/project-9\/$/);
  await page.goBack();
  await expectPage(page, 3, 2);
});

test('the next project follows the order and starts again after the last one', async ({ page }) => {
  await page.goto('/projects/project-10/');
  await expect(page.locator('.next h3 a')).toHaveAttribute('href', '/projects/project-1/');
});
