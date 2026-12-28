import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { site } from './src/config/site.ts';
import { linkPlugin, mathPlugin, picturePlugin, tablePlugin } from './src/lib/markdown.ts';

export default defineConfig({
  site: site.url,
  trailingSlash: 'ignore',
  // Keep the usual HTML whitespace rules, so words next to links never run together.
  compressHTML: true,
  devToolbar: { enabled: false },
  // Real pictures, also those written in Markdown, get responsive sizes.
  image: { layout: 'constrained' },
  integrations: [sitemap()],
  markdown: {
    // Code is shown in the colours of the site; a highlighting theme would bring its own.
    syntaxHighlight: false,
    // rawHtml: formulas count as text, for example in the list of contents.
    processor: satteri({
      features: { math: true, rawHtml: true },
      mdastPlugins: [picturePlugin, mathPlugin, tablePlugin, linkPlugin],
    }),
  },
});
