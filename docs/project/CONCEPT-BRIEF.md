# Concept brief

Shared by both concepts. The specific direction is in `prototypes/<concept>/DIRECTION.md`.

## Situation

A hiring manager or lead engineer opens the site, probably from a CV or a profile link, and gives it under a minute.
Afterwards they should know who Ediz Köller is, have looked at one project, and know how to get in touch.
The owner is a Diplom-Informatiker (German degree in computer science) and values things that are simple, clean and not overengineered.
The site itself is the first work sample: its precision has to show the skill, not its number of effects.

## Deliver

- `index.html` (home) and `project.html` (one project), plus `style.css`, and a script only if the idea needs it
- Plain HTML, CSS and JavaScript. No build step, no libraries, nothing loaded from other servers.
- Fonts: at most two families, open licence (OFL), as WOFF2 in `fonts/` together with the licence text. Download only the needed files.
- `?photo` in the URL shows the version with a photo (use a neutral, labelled placeholder, not a drawn or generated face). Without it, there must be no gap.
- `RATIONALE.md`: at most one page on idea, type, colour, grid, motion, and what would change in the real site

## Must hold

- Content from `prototypes/CONTENT.md`, in that wording. Do not make up facts, numbers, employers or technologies.
- Contact and CV reachable from every page without hunting for them.
- Sizes 360 to 3840 px without horizontal overflow. On 4K, type and layout grow and the page does not look lost.
- Texts of other lengths, 3 to 6 projects and other image formats must not break the layout.
- Readable and navigable without JavaScript. Semantic HTML, sensible heading order, visible focus, WCAG AA contrast.
- Motion short and subtle, with a purpose; off or minimal under `prefers-reduced-motion`.
- Page change between home and project with cross-document View Transitions; a normal page change is the fallback.
- Works in Chromium, Firefox and Safari; newer CSS only with a fallback.
- No cookie banner, no tracking, no theme switcher, no language switcher.

## Tools

- The prototypes are served at `http://127.0.0.1:4173/<concept>/` (needed for page transitions)
- `node tools/screenshot.mjs --help` for screenshots, page errors and overflow. Put images in `prototypes/<concept>/screenshots/`.
