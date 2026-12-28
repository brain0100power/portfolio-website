import { expect, test } from '@playwright/test';

test('an unknown address shows the page for it', async ({ page }) => {
  const response = await page.goto('/nothing-here/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');
});

test('the legal pages are switched off: no address, no link, not in the sitemap', async ({ page }) => {
  for (const path of ['/legal-notice/', '/privacy/']) {
    expect((await page.goto(path))?.status()).toBe(404);
  }
  await page.goto('/');
  await expect(page.locator('a[href*="legal"], a[href*="privacy"]')).toHaveCount(0);
  expect(await (await page.request.get('/sitemap-0.xml')).text()).not.toMatch(/legal|privacy/);
});
