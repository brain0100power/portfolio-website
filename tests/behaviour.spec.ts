import { expect, test, visibleProjects, writeUp } from './fixtures.ts';

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('all projects are listed and there are no dead controls', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/?projects=2');
    await expect(visibleProjects(page)).toHaveCount(10);
    await expect(page.getByRole('navigation', { name: 'Pages of projects' })).toHaveCount(0);
    await expect(page.locator('#projects-title')).toHaveAccessibleName('Projects');
    await expect(page.locator('button:visible')).toHaveCount(0);
  });
});

test('nothing moves or fades with reduced motion', async ({ page }) => {
  const motion = () =>
    page.evaluate(() => ({
      running: document.getAnimations().length,
      animated: [...document.querySelectorAll('*')].filter((element) => {
        const style = getComputedStyle(element);
        return style.animationName !== 'none' || /[1-9]/.test(style.transitionDuration);
      }).length,
    }));

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('link', { name: 'Next' }).click();
  expect(await motion()).toEqual({ running: 0, animated: 0 });

  // Without that wish, the new list fades in.
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await page.getByRole('link', { name: 'Next' }).click();
  await expect(page.locator('.project-page[data-projects-page="2"]')).toHaveCSS('animation-name', 'enter');
});

test('a formula can be reached by keyboard only when it scrolls', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(writeUp);
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('.scroll[tabindex]')).toHaveCount(0);
  await page.setViewportSize({ width: 360, height: 740 });
  const derivation = page.getByRole('group', { name: 'Derivation, scrolls sideways' });
  await expect(derivation).toHaveAttribute('tabindex', '0');
  await derivation.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => derivation.evaluate((area) => area.scrollLeft)).toBeGreaterThan(0);
});

test('the link to a numbered formula leads there', async ({ page }) => {
  await page.goto(writeUp);
  await page.getByRole('link', { name: '(1)' }).click();
  await expect(page).toHaveURL(/#eq-1$/);
  await expect(page.locator('#eq-1')).toBeInViewport();
});
