# Stage 1: check of the concept prototypes (2026-12-23)

Checked by the main session in Edge, in addition to the designers' own checks.

- **Both, passed:** no horizontal overflow at 390, 1440 and 3840 px (home) and 1440 px (project); every link reachable with real Tab presses and visibly focused; heading order correct; no requests to other servers.
- **B, passed:** switching the question with the arrow keys works; the answer and the colour change.
- **Reported by the designers, not repeated:** the other sizes, no-JavaScript, reduced motion, page transitions, contrast (A at least 5.8:1, B at least 9.9:1).
- **Not tested:** Firefox, Safari, real touch devices, screen readers.

## To fix if the direction is chosen

- **A:** white space beside tall images when texts are short; small screens show only Contact and CV in the header; the image transition exists only for project 1.
- **B:** no links to the page sections; "Diplom-Informatiker" is not explained in English; browsers without `:has()` get no focus outline on project links; no favicon (404).

## Concept C (`prototypes/c-balance/`)

- **Passed (main session, Edge):** no horizontal overflow or page errors at 390, 1440 and 3840 px (home) and 1440 px (project); every link and the switch reachable with real Tab presses and visibly focused; the switch fades everything except the marked part; heading order correct; no requests to other servers.
- **Reported by the designer, not repeated:** the other sizes, no-JavaScript, reduced motion, page transitions, lowest contrast about 4.8:1, 6 projects with long texts.
- **Not tested:** Firefox, Safari, real touch devices, screen readers.
- **To fix if chosen:** on wide screens the sticky switch can briefly cover text while scrolling; white space beside tall images; very long email addresses break mid-word; no skip link; only project 1 has the image transition.
- **Open question for the owner:** the idea needs projects where "my part" is a part of the whole. For solo projects, the marking needs another meaning, such as the hardest part.

## Concept D (`prototypes/d-figures/`, checked 2026-12-28)

- **Passed (main session, Edge):** no horizontal overflow or page errors at 390, 1440 and 3840 px (home), 390 and 1440 px (project page and page 3) and 1440 px (page 2, home with `?photo`); every link and the scrollable derivation reachable with real Tab presses and visibly focused on home (1440 px), page 3 and the project page (390 px); pager works from page 1 to 3 and back to `index.html#projects`; heading order correct; no requests to other servers; font licences included.
- **Reported by the designer, not repeated:** the other sizes, long texts, no-JavaScript, reduced motion, page transitions, lowest contrast 6.73:1.
- **Not tested:** Firefox, Safari, real touch devices, screen readers. MathML rendering differs between browsers, so formulas are the first thing to check there.
- **To fix if chosen:** Edge leaves too much space after integrals with limits; primes (x′) sat too high in an early version; pictures use only part of their field, so real screenshots could be shown larger; the first page transition in a fresh browser was sometimes missing; figure width and formula size are set by hand and should be calculated in the build.
- **Decide in stage 2:** how LaTeX in the project files becomes formulas at build time (MathML as in the prototype, or KaTeX HTML if browsers differ too much). Neither needs JavaScript in the browser.
- **Test note:** the local preview server refuses some connections when several checks run in parallel; repeat such a check alone before treating it as a page error.
