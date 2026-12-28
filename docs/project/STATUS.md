# Status

**Stage:** 3, build-out: finished. Stage 4, acceptance, is next. Branch `stage-3/build-out`.

## Done

- Stage 0: clone, project files, agent definitions
- Stage 1: concepts A to D, D chosen; on `main` as `v0.1.0`
- Stage 2: design system, Astro site with home page, project pages and one full write-up, palette file, dark mode, in-place project pages, tests; report in `docs/project/qa/stage-2-foundation.md`; approved, on `main` as `v0.2.0`
- Stage 3: preview image for shared links, drafts of the legal pages (switched off by the owner), code and tables in write-ups, project template, `docs/GUIDE.md`; report in `docs/project/qa/stage-3-build-out.md`
- First real project: `pqes.md`, a short write-up of the owner's PQES attacks, with the grid drawing `lattice.svg` (example numbers in the drawing match the text). Replaces the placeholder `project-1`.

## Next

1. Stage 4: full check, second independent design review, code review, launch guide with a hosting recommendation
2. Approval 3 by the owner, then `v1.0.0` on `main`

## Open

- Main colour: blue for now, may change (`src/config/palette.ts`)
- Real content, domain name and photo come from the owner later; `npm run placeholders` lists what is missing
- Test on a real phone

## View the site

`npm run build`, then `python -m http.server 4174 --bind 127.0.0.1 --directory dist` and http://127.0.0.1:4174/ (use `--bind 0.0.0.0` to see it on a phone in the same network). While working on it: `npm run dev`.
