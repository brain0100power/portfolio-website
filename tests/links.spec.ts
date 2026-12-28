import { expect, test } from './fixtures.ts';

// The same pages in every browser, so one is enough.
test.skip(({ browserName }) => browserName !== 'chromium');

test('every internal link, file and anchor exists', async ({ page }) => {
  const queue = ['/'];
  const seen = new Set(queue);
  const anchors = new Map<string, Set<string>>();
  const wanted: { from: string; path: string; hash: string }[] = [];

  for (let path = queue.shift(); path; path = queue.shift()) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
    anchors.set(path, new Set(await page.locator('[id]').evaluateAll((all) => all.map((element) => element.id))));
    const addresses = await page
      .locator('a[href], link[href], img[src]')
      .evaluateAll((all) =>
        all
          .filter((element) => element.getAttribute('rel') !== 'canonical')
          .map((element) => element.getAttribute('href') ?? element.getAttribute('src')!),
      );
    for (const address of addresses) {
      // '#' alone marks a link that is still a placeholder.
      if (address === '#') continue;
      const url = new URL(address, page.url());
      if (url.origin !== new URL(page.url()).origin) continue;
      if (/\.[a-z0-9]+$/i.test(url.pathname)) {
        expect((await page.request.get(url.pathname)).status(), `${path}: ${address}`).toBe(200);
        continue;
      }
      if (url.hash) wanted.push({ from: path, path: url.pathname, hash: url.hash.slice(1) });
      if (!seen.has(url.pathname)) {
        seen.add(url.pathname);
        queue.push(url.pathname);
      }
    }
  }

  expect(seen.size).toBe(13);
  for (const { from, path, hash } of wanted) {
    expect(anchors.get(path)?.has(hash), `${from}: ${path}#${hash}`).toBe(true);
  }
});

test('the head names the page, and search engines stay away until there is a real address', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Ediz Köller, Diplom-Informatiker');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://example.com/');
  const person = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(person!)).toEqual({ '@context': 'https://schema.org', '@type': 'Person', name: 'Ediz Köller' });
  expect((await page.request.get('/sitemap-index.xml')).status()).toBe(200);
  const image = new URL((await page.locator('meta[property="og:image"]').getAttribute('content'))!);
  expect((await page.request.get(image.pathname)).headers()['content-type']).toBe('image/png');
});
