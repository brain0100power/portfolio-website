# Stage 2: check of the foundation (2026-12-28)

## Tests (main session)

- `npm run check`: types, lint, contrast of all four palettes (lowest text pair 4.77:1) and maths font without errors.
- `npm test`: 113 passed, 4 skipped on purpose (link and head tests run in Edge only). Edge, Firefox and WebKit; 360 to 3840 px, console errors, axe in light and dark, in-place project pages, theme, no JavaScript, reduced motion, internal links.
- Lighthouse, simulated phone, home page and write-up, measured before the review fixes: performance 100, accessibility 100, best practices 100, LCP 1.1 s and 0.9 s, CLS 0. SEO 63 only because search engines are asked to stay away until the real address is set.
- Looked at: light and dark, 390 to 3840 px, 200% zoom (home page), formulas in all three engines.
- **Not tested:** real phones, real Safari, screen readers, Windows high contrast.

## Independent design review

First round: distinctiveness, hierarchy, typography and consistency 4 of 5, detail 3 of 5; "fail, but close". Not interchangeable or AI-looking. All ten findings were worked on:

| Finding | Result |
|---|---|
| Header links too close at 1440 px | "CV" instead of "CV (PDF)", at least 1.25rem apart |
| Safari pushes lines apart around formulas | fixed, with a test in all engines |
| Pictures too small on project pages and tablets | `--field-key`, `--field` grows with the window |
| "Previous" takes the place of "Next" | fixed places |
| Gap after integrals in Edge and Firefox | narrowed to -0.35em; see below |
| Text without contents aligns with nothing | starts at the left margin |
| Dates hard to find | own line |
| CV link twice in one glance | removed from the introduction |
| Small headings of Achievements and Experience | 1.5rem |
| Empty corner beside "Next project" | text starts at the top |

The review was not repeated after the fixes; the main session compared new screenshots with each finding. The next independent review is part of stage 4.

## Known and accepted

- **Integral gap:** a small part remains in Edge and Firefox. Taking back all of it would make the formula overlap once the browsers correct their error.
- **`npm audit`:** five known vulnerabilities in the SVG tool that Astro uses during the build. It only processes files of this project and is not part of the website. Astro 7.5.3 has no fixed version yet; check again before launch.
