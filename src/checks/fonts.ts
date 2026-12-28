/**
 * Every character in the built formulas and diagrams must be in the maths font, which holds only
 * a selection. Run after a build. With --warn, missing characters are listed without failing.
 */
import { globSync, readFileSync } from 'node:fs';
import { fontCharacters } from './font-cmap.ts';

const available = fontCharacters(new URL('../../public/fonts/lm-math-subset.woff2', import.meta.url));

/** A letter standing alone in <mi> is drawn with the italic letter of the font. */
function italic(code: number): number {
  const at = (from: string, to: number, length: number) =>
    code >= from.codePointAt(0)! && code < from.codePointAt(0)! + length ? to + code - from.codePointAt(0)! : 0;
  const single: Record<number, number> = {
    104: 0x210e, // h
    305: 0x1d6a4,
    567: 0x1d6a5,
    8706: 0x1d715,
    1013: 0x1d716,
    977: 0x1d717,
    1008: 0x1d718,
    981: 0x1d719,
    1009: 0x1d71a,
    982: 0x1d71b,
    8711: 0x1d6fb,
  };
  return (
    single[code] || at('A', 0x1d434, 26) || at('a', 0x1d44e, 26) || at('Α', 0x1d6e2, 25) || at('α', 0x1d6fc, 25) || code
  );
}

const unescapeHtml = (text: string): string =>
  text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, number) => String.fromCodePoint(Number(number)))
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&');

const missing = new Map<string, Set<string>>();
const dist = new URL('../../dist/', import.meta.url);
const pages = globSync('**/*.html', { cwd: dist });
if (!pages.length) throw new Error('Nothing to check: build the site first');

let formulas = 0;
for (const page of pages) {
  const html = readFileSync(new URL(page.replaceAll('\\', '/'), dist), 'utf8');
  const blocks = [
    ...(html.match(/<math[\s>][\s\S]*?<\/math>/g) ?? []),
    ...(html.match(/<text[\s>][\s\S]*?<\/text>/g) ?? []),
  ];
  formulas += blocks.length;
  for (const block of blocks) {
    for (const [, tag = '', attributes = '', content = ''] of block.matchAll(/<([a-z]+)([^>]*)>([^<]*)/g)) {
      const text = unescapeHtml(content).replace(/\s/gu, '');
      const slanted = tag === 'mi' && [...text].length === 1 && !attributes.includes('mathvariant="normal"');
      for (const character of text) {
        let code = character.codePointAt(0)!;
        if (slanted) code = italic(code);
        if (available.has(code)) continue;
        const name = `${String.fromCodePoint(code)} (U+${code.toString(16).toUpperCase().padStart(4, '0')})`;
        if (!missing.has(name)) missing.set(name, new Set());
        missing.get(name)!.add(page.replaceAll('\\', '/'));
      }
    }
  }
}

if (missing.size) {
  console.warn('Characters missing from the maths font (public/fonts/lm-math-subset.woff2):');
  for (const [character, where] of missing) console.warn(`  ${character} in ${[...where].join(', ')}`);
  if (!process.argv.includes('--warn')) process.exit(1);
} else {
  console.log(`Maths font: all characters of ${formulas} formulas and labels are there`);
}
