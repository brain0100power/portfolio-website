# Guide: filling the site with your content

Everything you need to change is in a few text files. You can look at the result at any time:
run `npm run dev` in the project folder and open http://localhost:4321/. The page updates when you save.

`npm run placeholders` lists everything that is still a placeholder.

## Where to change what

| What | Where |
|---|---|
| Name, introduction, contact, links, CV, photo, site address, projects per page | `src/config/site.ts` |
| Projects | one file each in `src/content/projects/` |
| Achievements and experience | `src/content/history.ts` |
| Colours | `src/config/palette.ts` |
| Legal notice and privacy (switched off) | `src/pages/_legal-notice.astro`, `src/pages/_privacy.astro` |

## First steps

1. **Introduction** (`intro` in `src/config/site.ts`): two sentences on what you do and what work you are looking for. The most important text on the site.
2. **Links**: replace `'#'` for GitHub and LinkedIn with the full addresses, and enter your email address.
3. **CV**: put the PDF into `public/` and set `cv: '/cv.pdf'`. Check what is in it: a home address or date of birth becomes public, and stays in the Git history even if you remove it later.
4. **Photo**: put it into `src/assets/` (create the folder) and set `photo: 'photo.jpg'`. A portrait format of 4:5, at least 600 pixels wide, fits best. Until then a placeholder stands in its place; `photo: false` removes the photo altogether.
5. **Achievements and experience** (`src/content/history.ts`): delete entries you don't need. If a whole list is empty, its section and its link in the header disappear.

## Adding a project

1. Copy `src/content/projects/_template.md` and give the copy a short name without spaces, such as `fast-fourier.md`. The name becomes the address: `/projects/fast-fourier/`.
2. Fill in the fields at the top. The template explains each one.
3. Write the text below them in Markdown. Every `##` heading appears in the list of contents.
4. Give each project its own `order`. Number 1 comes first, so put your best project there, not your newest. Gaps are fine, but no number may appear twice. Each page shows four projects.
5. Delete the placeholder projects you no longer need.

### The key figure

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
  fill: true                         # optional: covers the whole field and is cropped to fit,
                                     # for drawings without edges, like a grid; keep the
                                     # important part in the middle
```

Draw diagrams with `currentColor`, `var(--page)` and `var(--wash)`, so they follow palette and dark mode.

In the text, a picture on its own line becomes a figure; the title is its caption:
`![What it shows](./images/screenshot.png "Caption")`. `##` headings make the list of contents.
A caption may contain formulas between single dollar signs. Markdown removes one backslash before a
punctuation mark there, so write `\\,` for a thin space in a caption (`$72\\,439$`), not `\,`.

Code stands between lines of three backticks and tables are written with `|`; `project-4.md` shows both.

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

## Colours

Change `active` at the top of `src/config/palette.ts` to another palette, or edit its values.
The whole site follows, including the favicon and the placeholder pictures. Then run
`npm run preview-image`, which redraws the picture that chats and social networks show for a link.
`npm run check` fails if a combination becomes hard to read.

## Legal notice and privacy

Both pages are switched off: nobody can open them on the website, and nothing links to them. To switch one on,
remove the `_` at the start of its file name; the link in the footer appears by itself. Then remove the test
"the legal pages are switched off". Anything you fill in is public on GitHub as soon as you push it, even while the
page is switched off.

Both pages are drafts. They contain what is known about the site; the brackets are for you. This is not legal advice.
Things to clarify if you use them:

- **Do you need a legal notice?** § 5 DDG asks for one from "geschäftsmäßige, in der Regel gegen Entgelt angebotene" digital services. Whether a personal site meant to lead to employment counts is a question of interpretation.
- **Postal address**: if you need the notice, it includes one, and it is then public.
- **More details** may apply: a VAT ID or economic ID if you have one, and a responsible person if your write-ups count as journalistic content (§ 18 MStV).
- **Privacy**: the host decides what to write about recorded data. Hosts usually offer a text and a data processing agreement. The rights to name are access, correction, deletion, restriction, objection, data portability and complaint to a supervisory authority.
- **Dark mode choice**: it is stored on the visitor's device without asking for consent, on the understanding that § 25 (2) no. 2 TDDDG covers a function the visitor asked for.

## Saving your changes

```sh
npm run check
git add -A
git commit -m "Add project about ..."
git push
```

The repository is public. Raw material and private notes belong in `private/`, which Git ignores.
