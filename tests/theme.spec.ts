import type { Page } from '@playwright/test';
import { palette } from '../src/config/palette.ts';
import { expect, test, writeUp } from './fixtures.ts';

const rgb = (hex: string) => `rgb(${[1, 3, 5].map((at) => Number.parseInt(hex.slice(at, at + 2), 16)).join(', ')})`;
const light = rgb(palette.light.page);
const dark = rgb(palette.dark.page);

const background = (page: Page) => page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor);
const button = (page: Page) => page.getByRole('button', { name: 'Dark mode' });
const stored = (page: Page) => page.evaluate(() => localStorage.getItem('theme'));
const themeColours = (page: Page) =>
  page
    .locator('meta[name="theme-color"]')
    .evaluateAll((metas) => metas.map((meta) => (meta as HTMLMetaElement).content));

test('the system decides, and the site follows a change of the system', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  expect(await background(page)).toBe(dark);
  await expect(button(page)).toHaveAttribute('aria-pressed', 'true');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect.poll(() => background(page)).toBe(light);
  await expect(button(page)).toHaveAttribute('aria-pressed', 'false');
});

test('the button changes the theme, which is remembered and set before the first paint', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.addInitScript(() => {
    new MutationObserver((_, observer) => {
      if (!document.body) return;
      // The custom property comes from the inline styles, which apply before any stylesheet file has arrived.
      Object.assign(window, { first: getComputedStyle(document.documentElement).getPropertyValue('--page') });
      observer.disconnect();
    }).observe(document, { childList: true, subtree: true });
  });
  const first = () => page.evaluate(() => (window as unknown as { first: string }).first);

  await page.goto('/');
  await button(page).click();
  await expect(button(page)).toHaveAttribute('aria-pressed', 'true');
  expect(await background(page)).toBe(dark);
  // The change is not animated, also not for the fields of the figures.
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  expect(await stored(page)).toBe('dark');
  expect(await themeColours(page)).toEqual([palette.dark.page, palette.dark.page]);

  await page.reload();
  expect(await first()).toBe(palette.dark.page);
  await page.goto(writeUp);
  expect(await first()).toBe(palette.dark.page);
  await expect(button(page)).toHaveAttribute('aria-pressed', 'true');
  expect(await themeColours(page)).toEqual([palette.dark.page, palette.dark.page]);

  // Choosing what the system says removes the stored choice.
  await button(page).focus();
  await page.keyboard.press('Space');
  expect(await stored(page)).toBeNull();
  expect(await themeColours(page)).toEqual([palette.light.page, palette.dark.page]);
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect.poll(() => background(page)).toBe(dark);
});

test('light can be chosen on a dark system', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await button(page).click();
  expect(await background(page)).toBe(light);
  await page.reload();
  expect(await background(page)).toBe(light);
});
