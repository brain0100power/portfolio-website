# Concept D: rationale

**Idea in one sentence:** every project is introduced by its one key figure (a picture, a diagram or a formula), and all figures share one height, so a formula counts as much as a screenshot.

**Layout.** Two figures share a row. A wide figure gets about 58% of it, a narrow one 42%, so the rhythm of the page follows the figures and not a card template. The text always starts at the same height below them. The introduction and the header use the same edge. The first window at 1440 × 900 already shows who, what, how to get in touch and two projects.

**Pages of projects.** Four projects are two rows, so every full page has the same length. Two projects are one full row, which is why the last page does not look unfinished. A single leftover project gets its text beside the figure. The pager consists of plain links; numbers stay on the left, "Previous" and "Next" on the right.

**Colour.** Royal blue, the ink of German school fountain pens, in two strengths. Full ink is for what is written (formulas, the email address), diluted ink for what is shown (pictures, diagrams). Everything else is black on white. Full blue covers about 15% of the first window.

**Type.** Besley, a Clarendon. Sturdy slab faces of this kind were the usual bold companion to the "modern" romans that Computer Modern descends from, so headings, text and formulas look related. The formulas are set in Latin Modern Math, the OpenType version of the LaTeX look. Two font files, about 160 KB together.

**Maths.** Native MathML, no script. Each key formula states its width in em (`--em`) and is set as large as its field allows. The email address does the same with its length (`--chars`). Long derivations scroll inside their own area, can be reached with the keyboard, and show a soft edge where they continue.

**Motion.** One movement with a purpose: the figure you click becomes the head of the project page, and the name moves to its place in the header (0.35 s). Nothing moves with reduced motion.

**Secondary parts.** Achievements and experience are short columns with the date at the end of the sentence, not a table.

## What changes in the real site

- LaTeX source is converted to MathML when the site is built (for example with Temml), including the `--em` value.
- Every project has its own page, so the ten `from-…` anchors in `project.html` and their CSS rules disappear. They only exist because one page stands for all projects here.
- The pages of projects are generated: four per page, newest first. The author marks a figure as wide or narrow.
- The `?photo` script disappears; the photo is there or not.
- The maths font covers Latin, Greek, common operators, arrows and brackets. A new symbol outside this set needs a new subset.
- Placeholder pictures are drawn in the site's blue. Real pictures bring their own colours; the pale field and the margin around them keep the page calm.

## Fonts and licences

- Besley: SIL Open Font License 1.1, `fonts/Besley-OFL.txt`; reduced to Latin
- Latin Modern Math 1.959: GUST Font License, `fonts/LatinModernMath-GUST-FONT-LICENSE.txt`; reduced and therefore renamed to "LM Math Subset", its `MATH` table is kept
