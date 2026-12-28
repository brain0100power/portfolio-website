# Decisions

- **2026-12-23, working folder:** `D:\dev\portfolio-website`, a fresh clone. OneDrive would sync `node_modules` and can lock files. D: has no OneDrive backup, so GitHub is the backup.
- **2026-12-23, agents:** four native Claude Code subagents (`concept-designer`, `frontend-builder`, `browser-qa`, `independent-reviewer`). Architecture, copy and integration stay in the main session. No extra framework, no persistent agent memory.
- **2026-12-23, language:** English for the site and everything in the project.
- **2026-12-23, launch:** done by the owner later; not part of the project.
- **2026-12-23, versions:** progress is tracked on GitHub. The working branch is pushed after every work package; each approved stage goes to `main` with a version tag.
- **Provisional until the design direction is approved:** Astro with TypeScript, custom CSS with design tokens, Markdown content, native View Transitions with fallback. Reason: finished HTML, JavaScript only where something is interactive.
- **2026-12-28, design direction (approval 1):** concept D, `prototypes/d-figures/`. The main colour may still change.
- **2026-12-28, stack confirmed:** Astro, TypeScript, custom CSS with design tokens, Markdown content. Formulas are written in LaTeX and become MathML at build time (Temml), so the browser needs no script for them. KaTeX is the fallback if Firefox or WebKit show them badly.
- **2026-12-28, pages of projects:** all pages are in the HTML of the home page and a small script shows one at a time. Reason: the owner wants to stay on the page; separate list pages are not needed for that.
- **2026-12-28, palette:** explicit colours for light and dark in `src/config/palette.ts` instead of colours calculated from one hue. Reason: predictable in every browser, and a check can prove that every combination is readable.
- **2026-12-28, legal pages:** switched off by the owner. The files start with `_`, which Astro ignores; removing it brings page and footer link back.
