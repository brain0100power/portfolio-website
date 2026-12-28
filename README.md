# Portfolio website of Ediz Köller

A static site built with [Astro](https://astro.build). Needs Node 22.23.4 or newer.

## Run

```sh
npm install
npm run dev                               # development server
npm run build                             # finished site in dist/
npm run preview                           # look at the finished site
npm run check                             # types, lint, colour contrast, maths font
npx playwright install firefox webkit     # once; Edge must be installed
npm test                                  # builds, then tests in Edge, Firefox and WebKit
npm run placeholders                      # what still has to be filled in
```

## Where to change what

| What | Where |
|---|---|
| Name, introduction, contact, links, CV, photo, site address, projects per page | `src/config/site.ts` |
| Colours | `src/config/palette.ts` |
| Projects | one file each in `src/content/projects/` |
| Achievements and experience | `src/content/history.ts` |
| Legal notice and privacy | `src/pages/legal-notice.astro`, `src/pages/privacy.astro` |
| Sizes, spacing, durations | `src/styles/tokens.css` |

A CV goes into `public/` (`cv: '/cv.pdf'`), a photo into `src/assets/` (`photo: 'photo.jpg'`).
While the site address is `https://example.com`, search engines are asked not to list the site.

## Colours

Change `active` at the top of `src/config/palette.ts` to another palette, or edit its values.
The whole site follows, including the favicon and the placeholder pictures. `npm run check` fails
if a combination becomes hard to read.

## Projects

The file name is the address: `write-up.md` becomes `/projects/write-up/`. `order` sets the position
in the list. The fields above the text are checked when the site is built; copy an existing file.

`figure` is the one key figure of a project:

```yaml
figure:
  type: picture                      # a PNG, JPG or WebP next to the project file
  image: ./images/screenshot.png
  alt: What the picture shows
  wide: true                         # takes more of its row
```

```yaml
figure:
  type: formula
  tex: 'P(A\mid B)=\frac{P(B\mid A)\,P(A)}{P(B)}'
  em: 12.5                           # width of the formula in em; raise it if the formula is cut off
  spoken: The formula in words, for screen readers
```

```yaml
figure:
  type: diagram                      # an SVG file in src/content/drawings/
  drawing: automaton
  alt: What the diagram shows
```

Draw diagrams with `currentColor`, `var(--page)` and `var(--wash)`, so they follow palette and dark mode.

In the text, a picture on its own line becomes a figure; the title is its caption:
`![What it shows](./images/screenshot.png "Caption")`. `##` headings make the list of contents.

## Formulas

Written in LaTeX, turned into MathML when the site is built. A mistake stops the build and names the file.

- In a sentence: `$f \in L^1(\mathbb{R})$`. A dollar sign as such is `\$`.
- On its own line, with `$$` on separate lines:

  ```latex
  $$
  \widehat{f*g}(\xi)=\hat f(\xi)\,\hat g(\xi) \tag{1}
  $$
  ```

- `\tag{1}` numbers the formula; `[(1)](#eq-1)` links to it. `\label` and `\ref` are not supported.
- For several lines use `\begin{aligned} … \end{aligned}`, not `align`.
- Long formulas belong on their own line: there they can scroll on a phone, in a sentence they cannot.

The maths font holds only a selection of characters. `npm run build` warns about a missing one and
`npm run check` fails.

Fonts: Besley (SIL Open Font License) and a selection from Latin Modern Math (GUST Font License);
the licences are next to the files in `public/fonts/`.
