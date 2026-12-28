/** Checks that the preview image fits name and colours. With --write, draws it with the installed Edge. */
import { existsSync, globSync, readFileSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { previewHtml, previewPath, previewSize } from '../lib/preview-image.ts';

const folder = fileURLToPath(new URL('../../public/', import.meta.url));
const file = folder + previewPath.slice(1);

if (process.argv.includes('--write')) {
  const { chromium } = await import('@playwright/test');
  const font = readFileSync(`${folder}fonts/besley.woff2`).toString('base64');
  const browser = await chromium.launch({ channel: 'msedge' });
  const page = await browser.newPage({ viewport: previewSize });
  await page.setContent(previewHtml(`data:font/woff2;base64,${font}`));
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: file });
  await browser.close();
  for (const old of globSync('preview-*.png', { cwd: folder })) {
    if (`/${old}` !== previewPath) rmSync(folder + old);
  }
  console.log(`Preview image: public${previewPath}`);
} else if (existsSync(file)) {
  console.log('Preview image: fits name and colours');
} else {
  console.error('The preview image does not fit the name or colours any more. Run: npm run preview-image');
  process.exit(1);
}
