import { chromium } from '@playwright/test';
const [out] = process.argv.slice(2);
const browser = await chromium.launch({ channel: 'msedge' });
const jobs = [
  ['v2-first', '/projects/pqes/', 1440, 900, 'light', false],
  ['v2-full', '/projects/pqes/', 1440, 900, 'light', true],
  ['v2-phone', '/projects/pqes/', 390, 844, 'dark', true],
];
await Promise.all(jobs.map(async ([name, path, width, height, colorScheme, fullPage]) => {
  const page = await browser.newPage({ viewport: { width, height }, colorScheme });
  await page.goto('http://127.0.0.1:4174' + path, { timeout: 20000 });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${out}/${name}.png`, fullPage });
}));
await browser.close();
