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
