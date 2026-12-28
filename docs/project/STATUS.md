# Status

**Stage:** 2, foundation: finished, waiting for approval 2 by the owner. Branch `stage-2/foundation`.

## Done

- Stage 0: clone, project files, agent definitions
- Stage 1: concepts A to D, D chosen; on `main` as `v0.1.0`
- Stage 2: design system, Astro site with home page, project pages and one full write-up, palette file, dark mode, in-place project pages, tests; report in `docs/project/qa/stage-2-foundation.md`

## Next

1. Approval 2, then merge to `main` and tag `v0.2.0`
2. Stage 3: preview image for shared links, structure for the legal pages, guide for adding content, photo, code blocks in write-ups; first real project if the owner has one ready
3. Stage 4: full check, second independent review, launch guide, approval 3

## Open

- Main colour: blue for now, may change (`src/config/palette.ts`)
- Real content, domain name and photo come from the owner later; `npm run placeholders` lists what is missing
- Test on a real phone

## View the site

`npm run build`, then `python -m http.server 4174 --bind 127.0.0.1 --directory dist` and http://127.0.0.1:4174/ (use `--bind 0.0.0.0` to see it on a phone in the same network). While working on it: `npm run dev`.
