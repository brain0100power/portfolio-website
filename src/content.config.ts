import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const placeholder = z.string().regex(/^\[.+\]$/, 'must be a placeholder in [square brackets]');

const link = z.strictObject({
  label: z.string().min(1),
  url: z.string().regex(/^(#|https?:\/\/|\/)/, "must be '#', a full address or a path starting with /"),
});

const shared = {
  /** Small note inside the field, for placeholders only */
  label: z.string().optional(),
  /** Another note on the project page */
  pageLabel: z.string().optional(),
  /** A wide figure takes more of its row than a narrow one */
  wide: z.boolean().default(false),
};

const projects = defineCollection({
  loader: glob({ pattern: ['*.md', '!_*.md'], base: './src/content/projects' }),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string().min(1),
      year: z.union([z.number().int(), z.string().min(1)]),
      /** Position in the list, 1 comes first */
      order: z.number().int().positive(),
      /** 'alone', or the number of people in the group */
      team: z.union([z.literal('alone'), z.number().int().min(2), placeholder]),
      topics: z.string().min(1),
      /** One or two sentences for the list */
      summary: z.string().min(1),
      /** Longer summary at the top of the project page; the list summary if left out */
      lead: z.string().optional(),
      /** For search engines; the summary if left out */
      description: z.string().optional(),
      links: z.array(link).default([]),
      figure: z.discriminatedUnion('type', [
        z
          .strictObject({
            type: z.literal('picture'),
            /** A PNG, JPG or WebP file next to the project, for example ./images/shot.png */
            image: image().optional(),
            /** Or the name of a drawing in src/content/drawings/ */
            drawing: z.string().optional(),
            alt: z.string().min(1),
            ...shared,
          })
          .refine((figure) => Boolean(figure.image) !== Boolean(figure.drawing), 'give either image or drawing'),
        z.strictObject({
          type: z.literal('diagram'),
          drawing: z.string(),
          alt: z.string().min(1),
          /** Cover the whole field, cropping the drawing: for drawings without edges, like a grid */
          fill: z.boolean().default(false),
          ...shared,
        }),
        z.strictObject({
          type: z.literal('formula'),
          tex: z.string().min(1),
          /** Width of the formula in em: it is set as large as its field allows */
          em: z.number().positive(),
          /** The formula in words, for screen readers */
          spoken: z.string().min(1),
          ...shared,
        }),
      ]),
    }),
});

export const collections = { projects };
