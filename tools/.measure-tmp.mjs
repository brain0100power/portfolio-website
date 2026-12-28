import { chromium } from '@playwright/test';
const browser = await chromium.launch({ channel: 'msedge' });
for (const [w, h] of [[1440, 900], [2560, 1440], [390, 844]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.goto('http://127.0.0.1:4174/projects/pqes/', { timeout: 20000 });
  await page.evaluate(() => document.fonts.ready);
  const r = await page.evaluate(() => ({ total: document.documentElement.scrollHeight, textTop: Math.round(document.querySelector('.prose').getBoundingClientRect().top), prose: Math.round(document.querySelector('.prose').getBoundingClientRect().height) }));
  console.log(w, JSON.stringify(r));
}
await browser.close();
