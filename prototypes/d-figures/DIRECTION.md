# Direction D

The owner wants a fourth design **between A and C, maybe with a bit more colour than A**.
What they said before: A is too much like a CV and maybe boring; B is good because it is loud, but too loud; they like sites that are simple, clean and not overengineered.

- **A (`prototypes/a-document/`)**: white page, small green links, one strict vertical line, small pictures, dates on the left. Calm and readable, but table-like.
- **C (`prototypes/c-balance/`)**: big orange name block, huge pictures alternating left and right, "Show only my part" switch.

You may look at these two folders to judge the distance. D has its own typeface and colour; it is not A recoloured or C shrunk.

## New facts about the content

- The projects are **personal technical projects and write-ups**, made **alone or in a small group**. Work projects may come later. No clients, no "for whom", no "my part" marking.
- Some projects will contain **maths in LaTeX style**.
- The list will grow over time, so the Projects section is **split into pages**.

## Idea to start from

**Every project is introduced by its one key figure: a picture, a diagram or a formula.**
All figures sit in fields of the same height, so a formula counts as much as a screenshot, a project without a picture never looks incomplete, and every page of projects has the same length.
Colour lives mainly in these fields. Sharpen this idea or make it more precise, but keep its core.

## Fixed points

- **Colour:** calm white base, one main colour with at most one relative of it. Clearly visible in the first window at 1440 × 900 (about 10 to 20% of the area), never a full window. Not A's green, B's yellow or C's orange.
- **Name:** between A and C, about 25 to 33% of the window width at 1440 px.
- **Projects:** larger than in A, more compact than in C. The first project is at least partly visible in the first window at 1440 × 900. The list must be quick to scan. No uniform card grid.
- **Pages of projects:** 4 projects per page. Page 1 is the section on the home page; pages 2 and 3 are `projects-2.html` and `projects-3.html` with the same list and pager, without the introduction. Pager under the list with page numbers, previous and next as words, and a clear current page (`aria-current="page"`). Real links, no JavaScript. Page 1 links from other pages go to `index.html#projects`. The last page is not full (2 projects) and must still look right.
- **Maths:** `project.html` is a write-up with inline maths, a separate formula, a numbered formula that the text refers to, and one aligned derivation of several lines. Use native MathML with a self-hosted maths font that has the Computer Modern / Latin Modern look, reduced to the needed characters while keeping its `MATH` table; an open licence that allows self-hosting is fine, include the licence text. Long formulas scroll inside their own area on phones, reachable by keyboard; the page itself never scrolls sideways. Formulas may also appear as the key figure in the list.
- **Not a CV:** achievements and experience are short, clearly secondary and not a table with dates on the left.

## Content

Use `prototypes/CONTENT.md` with the replacements in its last part, "Changes for concept D".

## Solved here from the start

Skip link; section links plus CV and contact in the header, also on phones; "Diplom-Informatiker" explained in English; visible focus without `:has()`; favicon; no large empty area beside tall pictures; long email addresses break sensibly; the figure moves along in the page transition for every project in the list, not only the first.
