import { expect, test, writeUp } from './fixtures.ts';

const widths = [360, 390, 768, 1024, 1440, 1920, 2560, 3840];

for (const path of ['/', '/?projects=2', '/?projects=3', writeUp, '/projects/project-4/', '/projects/pqes/']) {
  test(`no horizontal overflow and formulas fit their fields: ${path}`, async ({ page }) => {
    await page.goto(path);
    for (const width of widths) {
      await page.setViewportSize({ width, height: width < 700 ? 844 : 900 });
      await page.evaluate(() => document.fonts.ready);
      const problems = await page.evaluate(() => {
        const found: string[] = [];
        const extra = document.documentElement.scrollWidth - document.documentElement.clientWidth;
        if (extra > 0) found.push(`page is ${extra}px too wide`);
        for (const math of document.querySelectorAll<Element>('.field.formula math')) {
          const field = math.closest('.field')!.getBoundingClientRect();
          if (!field.width) continue;
          // The box of a block formula is as wide as its container, so measure its content.
          const parts = [...math.querySelectorAll('mi, mo, mn')].map((part) => part.getBoundingClientRect());
          const left = Math.min(...parts.map((part) => part.left));
          const right = Math.max(...parts.map((part) => part.right));
          if (left < field.left || right > field.right) found.push('a formula is wider than its field');
        }
        return found;
      });
      expect(problems, `at ${width}px`).toEqual([]);
    }
  });
}

test('formulas inside a sentence do not push its lines apart', async ({ page }) => {
  await page.goto(writeUp);
  await page.evaluate(() => document.fonts.ready);
  const extra = await page.locator('.prose p:has(math)').evaluateAll((paragraphs) =>
    paragraphs.map((paragraph) => {
      const line = Number.parseFloat(getComputedStyle(paragraph).lineHeight);
      const { height } = paragraph.getBoundingClientRect();
      return height - Math.round(height / line) * line;
    }),
  );
  expect(extra.length).toBeGreaterThan(0);
  for (const pixels of extra) expect(Math.abs(pixels)).toBeLessThan(3);
});

test('wide code and tables scroll in their own area and can be reached with the keyboard', async ({ page }) => {
  await page.goto('/projects/project-4/');
  const code = page.locator('.prose pre').first();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(code).toHaveAttribute('tabindex', '0');
  await expect(code).toHaveAttribute('aria-label', /scrolls sideways/);
  await expect(page.locator('.scroll table')).toHaveCount(1);
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(code).not.toHaveAttribute('tabindex');
});

test('the photo has its place in the introduction, as a placeholder until there is one', async ({ page }) => {
  await page.goto('/');
  const photo = page.locator('.intro .photo');
  await expect(photo).toHaveCount(1);
  await expect(photo).toHaveAttribute('role', 'img');
  const box = await photo.boundingBox();
  expect(box && Math.abs(box.width / box.height - 0.8)).toBeLessThan(0.01);
});

test('a caption can hold formulas, set like those in the text', async ({ page }) => {
  await page.goto('/projects/pqes/');
  const caption = page.locator('figure.shot figcaption').first();
  await expect(caption.locator('math')).not.toHaveCount(0);
  await expect(caption).not.toContainText('$');
});
