# Design system

Binding for the website. Source: concept D (`prototypes/d-figures/`), chosen by the owner on 2026-12-28.
The prototype's `style.css` holds the exact values for anything this file describes only in words; where they differ, this file wins.

**Central idea:** every project is introduced by its one key figure: a picture, a diagram or a formula. All figures share one height, so a formula counts as much as a screenshot.

## Colour

Colours come only from `src/config/palette.ts`. The build turns them into CSS custom properties for light and dark; no colour value appears anywhere else, including the favicon, `theme-color` and placeholder pictures.

| Token | CSS | Use |
|---|---|---|
| page | `--page` | page background, background of placeholder pictures, circles in diagrams |
| text | `--text` | text, headings |
| quiet | `--quiet` | years, notes, captions; never for links |
| accent, accentHover | `--accent`, `--accent-hover` | links, lines in diagrams, focus outline, text on wash |
| fill, fillHover | `--fill`, `--fill-hover` | formula fields, contact, current page number, skip link |
| onFill | `--on-fill` | everything on fill, including the focus outline there |
| wash, washHover | `--wash`, `--wash-hover` | picture and diagram fields, numbered formulas |

Full colour is for what is written (formulas, the email address), pale colour for what is shown (pictures, diagrams).

Text pairs need at least 4.5:1 in both modes: text, quiet, accent and accentHover on page; text and accent on wash and washHover; onFill on fill and fillHover. `npm run check` proves this for every palette in the file.

## Light and dark

- The system setting decides, through `prefers-color-scheme`, also without JavaScript.
- The button at the end of the header navigation changes it. The choice is stored in `localStorage` under `theme` and set as `data-theme` on `<html>` before the first paint, so nothing flashes. Choosing what the system already says removes the stored value, so the site follows the system again.
- The button is a half-filled circle (inline SVG, `currentColor`, 1.25rem in a 2.75rem target) with the name "Dark mode" and `aria-pressed`. Without JavaScript it is not shown.
- `color-scheme` is set for both modes. Real pictures are not altered in dark mode.
- The change itself is not animated.

## Type

- **Besley** (variable, 400 to 900) for everything; fallback "Rockwell", "Georgia", serif. Weights in use: 400 text, 600 headings and email, 700 name.
- **LM Math Subset** for formulas and letters in diagrams; fallback "Latin Modern Math", "STIX Two Math", "Cambria Math", math.
- Root size `clamp(1rem, 0.5rem + 0.65vw, 2.5rem)`: 16 px on phones, 33 px at 3840. All other sizes are in rem.

| Token | Size | Use |
|---|---|---|
| `--size-display` | `clamp(2.9rem, 13.5vw, 4.25rem)` | name on the home page |
| `--size-title` | `clamp(2rem, 1.2rem + 3vw, 3.25rem)` | title of a project page |
| `--size-h2` | 1.75rem | section headings |
| `--size-lead` | 1.5rem, phones 1.3125rem | introduction, summary |
| `--size-h3` | 1.5rem | project titles, headings of Achievements, Experience, Contact, name in the small header |
| `--size-small-h` | 1.25rem | subheadings in a write-up, smallest email address |
| `--size-prose` | 1.0625rem | text of a write-up, line height 1.65 |
| `--size-body` | 1rem | everything else, line height 1.55 |
| `--size-label` | 0.8125rem | label inside a figure field |

Text lines end at 34em; the text of a write-up at 43rem.

## Space and layout

- Page: at most 96rem wide, side margin `clamp(1.25rem, 4.5vw, 4rem)`.
- Spacing steps: 0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 3, 3.5 rem; `--gap` 2rem between columns; `--section` 6rem between sections (phones 4.5rem).
- `--field` `clamp(15.5rem, 45vw, 21rem)`: the one height of all key figures in the list.
- `--field-key` 22rem, 19.25rem within the denser project page: height of a picture or diagram at the head of its project page, from 50em up. Formulas keep `--field`. On a 1440 × 900 window the text of a write-up starts on the first screen.
- One breakpoint for layout: 50em. Below it, one column. A second one at 85em only aligns the header navigation with the narrow column.
- Rows are 58 to 42. A wide and a narrow figure share a row; the author marks which is wide. Two of the same kind share it equally. A figure on its own in the last row has its text beside it and keeps its wide or narrow width.
- Square corners, no shadows, no borders, no gradients except the soft edge of scrolling formulas.

## Components

- **Header:** name, then Projects, Achievements, Experience, Contact, CV, theme button. The gap between links is never below 1.25rem. The introduction does not repeat the CV link; it is in the header and the contact field of every page. Large name as `h1` on the home page, small linked name on others. Not sticky.
- **Photo:** portrait 4:5 beside the facts in the introduction (`--photo`, `--photo-small` on phones), as in concept D with `?photo`. Until the owner adds one, a wash field with the label "[Photo, 4:5]" stands in its place; `photo: false` removes it.
- **Key figure:** field with one picture, diagram or formula. Pictures should use the field well: at most 2rem of space above and below and 1.5rem at the sides, never cropped. Exception: a diagram without natural edges, like a grid, may set `fill: true` and cover the whole field, cropped to its shape; its important part then lies in the middle. The label at the bottom left appears only for placeholders.
- **Project in the list:** figure, title, one or two sentences, facts ("Alone, 2026. Topics"). The whole project is one click target; its text can still be selected.
- **Pages of projects:** four per page. Below the list: page numbers left, "Previous" and "Next" right, each always in its own place. Each control is a link with a real address (`/?projects=2`), so it can be opened in a new tab. A plain click changes the list in place, updates the address, brings the "Projects" heading into view if it is not visible, and moves keyboard focus to the heading, which names the page ("Projects, page 2 of 3", the page part visually quiet). Back and forward work. Opening such an address shows the right page from the first paint. Without JavaScript all projects are listed and the pager is not shown. With four or fewer projects there is no pager.
- **Write-up:** title, summary, facts and links, key figure across the full width, then text with a list of contents beside it (sticky on wide screens), the next project, contact. Without a list of contents the text starts at the left margin. A write-up is denser than the home page: smaller title (`--size-title-project`) and summary (`--size-lead-project`), `h2` at the `h3` size, prose leading 1.6. From 50em up, the article and the next project (class `dense`) scale their text and spacing tokens by about 0.875, see the end of `tokens.css`; header and contact keep their size on every page. On phones the write-up keeps the normal sizes.
- **Formulas:** inline, separate, numbered (pale background, number at the right, can be linked), aligned derivations. Wide ones scroll in their own area, reachable by keyboard only when they really scroll.
- **Figures in a write-up:** picture or drawing on a wash field with a caption below in quiet. A caption may hold formulas. A plot of data has real axes with tick labels, the same scale on both axes when distances matter, a dashed coordinate grid so it is not mistaken for the data, and labels on the points the text refers to; the caption says what each marking means.
- **Code and tables in a write-up:** code on wash in the system's monospace font, without syntax colours; tables without lines. Both scroll in their own area like wide formulas.
- **Preview image for shared links:** name and degree on fill, 1200 × 630, drawn by `npm run preview-image` from `site.ts` and `palette.ts`.
- **Achievements, Experience:** short columns, date at the end on its own line, in quiet. Never a table with dates on the left.
- **Contact:** fill field on every page, large email address that shrinks before it breaks.
- **Links:** links to other sites and to PDF files open in a new tab (`target="_blank" rel="noopener"`, through `Link.astro` and the Markdown link plugin) and carry the hidden text "(opens in a new tab)" for screen readers. Links within the site and email links open in place.
- **Focus:** 3px outline in accent, offset 4px (on-fill colour inside fill fields).

## Motion

| Token | Value | Use |
|---|---|---|
| `--time-short` | 0.15s | hover colour of a field, new list page fading in |
| `--time-move` | 0.35s | figure moving between list and project page |
| `--ease` | `cubic-bezier(0.3, 0, 0.1, 1)` | movement |

- The clicked figure becomes the head of the project page and moves back again (native cross-document View Transitions, normal page change as the fallback).
- Nothing else moves. With `prefers-reduced-motion: reduce` nothing moves or fades.

## Avoid

Gradient heroes, glass, uniform card grids, pill tags, small uppercase labels, numbered sections, icons as decoration, entrance animations on scroll.
