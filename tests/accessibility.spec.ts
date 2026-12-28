import AxeBuilder from '@axe-core/playwright';
import { expect, test, writeUp } from './fixtures.ts';

for (const colorScheme of ['light', 'dark'] as const) {
  for (const [path, width] of [
    ['/', 1440],
    ['/?projects=2', 390],
    [writeUp, 1440],
    [writeUp, 390],
    ['/projects/project-4/', 390],
    ['/legal-notice/', 390],
    ['/privacy/', 1440],
  ] as const) {
    test(`axe finds nothing: ${path} at ${width}px, ${colorScheme}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme });
      await page.setViewportSize({ width, height: 844 });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map((violation) => `${violation.id}: ${violation.nodes.map((node) => node.target)}`)).toEqual(
        [],
      );
    });
  }
}
