/** Plugins for Sätteri, Astro's Markdown processor: formulas, pictures and tables in write-ups. */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { SatteriProcessorOptions } from '@astrojs/markdown-satteri';
import { newTabNote, opensNewTab } from './links.ts';
import { equationHtml, toMathML } from './math.ts';

type PluginEntry = NonNullable<SatteriProcessorOptions['mdastPlugins']>[number];

const fileName = (url: URL | undefined): string => (url ? fileURLToPath(url) : 'a Markdown file');

/** A broken formula stops the build and names the file. */
function inFile<T>(url: URL | undefined, tex: string, render: () => T): T {
  try {
    return render();
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    throw new Error(`LaTeX error in ${fileName(url)}: ${reason}\nFormula: ${tex}`);
  }
}

// A function, so that every file starts with an empty list of formula numbers.
export const mathPlugin: PluginEntry = () => {
  const numbers = new Set<string>();
  return {
    name: 'math',
    inlineMath(node, context) {
      const value = inFile(context.fileURL, node.value, () => toMathML(node.value, false));
      context.replaceNode(node, { type: 'html', value });
    },
    math(node, context) {
      const value = inFile(context.fileURL, node.value, () => {
        const { html, tag } = equationHtml(node.value);
        if (tag && numbers.has(tag)) throw new Error(`The number ${tag} is used twice`);
        if (tag) numbers.add(tag);
        return html;
      });
      context.replaceNode(node, { type: 'html', value });
    },
  };
};

const escapeHtml = (text: string): string =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** An inline SVG from src/content/drawings/, so it follows the palette and dark mode. */
function drawingHtml(name: string, alt: string, fileURL: URL | undefined): string {
  if (!fileURL) throw new Error(`Cannot find the drawing '${name}' without a file address`);
  const svg = readFileSync(new URL(`../drawings/${name}.svg`, fileURL), 'utf8');
  const box = /viewBox="[\d.-]+ [\d.-]+ ([\d.]+) ([\d.]+)"/.exec(svg);
  if (!box) throw new Error(`The drawing '${name}' needs a viewBox`);
  const ratio = Number(box[1]) / Number(box[2]);
  return svg.replace('<svg ', `<svg role="img" aria-label="${escapeHtml(alt)}" style="--ratio:${ratio}" `).trim();
}

/**
 * A picture on its own line becomes a figure; its title is the caption:
 * `![Description](./images/shot.png "Caption")` or `![Description](drawing:name "Caption")`.
 */
export const picturePlugin: PluginEntry = {
  name: 'picture',
  paragraph(node, context) {
    const [image, ...others] = node.children;
    if (image?.type !== 'image' || others.length) return;
    // The caption may hold formulas between single dollar signs, like the text.
    const captionHtml = (image.title ?? '')
      .split(/(\$[^$]+\$)/)
      .map((part) =>
        /^\$[^$]+\$$/.test(part)
          ? inFile(context.fileURL, part, () => toMathML(part.slice(1, -1), false))
          : escapeHtml(part),
      )
      .join('');
    const caption = image.title ? `<figcaption>${captionHtml}</figcaption>` : '';
    const open = { type: 'html' as const, value: '<figure class="shot"><div class="field picture">' };
    const close = { type: 'html' as const, value: `</div>${caption}</figure>` };
    const picture = image.url.startsWith('drawing:')
      ? {
          type: 'html' as const,
          value: drawingHtml(image.url.slice('drawing:'.length), image.alt ?? '', context.fileURL),
        }
      : {
          type: 'image' as const,
          url: image.url,
          alt: image.alt ?? '',
          // The text column is at most 43rem wide.
          data: { hProperties: { sizes: '(min-width: 50em) 43rem, 90vw' } },
        };
    context.replaceNode(node, [open, picture, close]);
  },
};

/** A wide table scrolls in its own area, like a long formula. */
export const tablePlugin: PluginEntry = {
  name: 'table',
  table(node, context) {
    const open = { type: 'html' as const, value: '<div class="scroll" data-label="Table, scrolls sideways">' };
    context.insertBefore(node, open);
    context.insertAfter(node, { type: 'html' as const, value: '</div>' });
  },
};

/** A link in a write-up to another site or to a PDF opens in a new tab, like the other links of the site. */
export const linkPlugin: PluginEntry = {
  name: 'link',
  link(node, context) {
    if (!opensNewTab(node.url)) return;
    context.replaceNode(node, {
      ...node,
      data: { hProperties: { target: '_blank', rel: 'noopener' } },
      children: [...node.children, { type: 'html', value: `<span class="sr">${newTabNote}</span>` }],
    });
  },
};
