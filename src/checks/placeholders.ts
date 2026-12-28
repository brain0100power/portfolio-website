/** Lists what is still a placeholder in the settings, the content and the plain pages. */
import { globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const files = [
  'src/config/site.ts',
  ...globSync('src/content/**/*.{md,ts}', { cwd: root }).filter((file) => !file.includes('_template')),
  // only the legal pages that are switched on
  ...globSync('src/pages/{legal-notice,privacy}.astro', { cwd: root }),
].map((file) => file.replaceAll('\\', '/'));

let count = 0;
for (const file of files) {
  let inFormula = false;
  readFileSync(root + file, 'utf8')
    .split('\n')
    .forEach((line, index) => {
      // Square brackets in LaTeX and code are not placeholders.
      if (line.trim() === '$$') inFormula = !inFormula;
      if (inFormula || /^\s*(tex:|\*|\/\*\*|\/\/)/.test(line)) return;
      const text = line.replace(/\$[^$]*\$|`[^`]*`/g, '');
      const found = [
        // Not an array index, not the text of a Markdown link.
        ...(text.match(/(?<![\w\]])\[[A-Za-z][^[\]'"]*\](?!\()/g) ?? []),
        ...(/(url:\s*["']#["']|(github|linkedin|cv):\s*'#')/.test(text) ? [`link still set to '#'`] : []),
        ...(/url:\s*'https:\/\/example\.com'/.test(text) ? ['site address still example.com'] : []),
        ...(/^\s*photo:\s*''/.test(text) ? ['no photo yet'] : []),
      ];
      for (const item of found) console.log(`${file}:${index + 1}  ${item}`);
      count += found.length;
    });
}
console.log(count ? `\n${count} placeholders left` : 'No placeholders left');
