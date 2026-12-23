# Concept C: My part in colour

**Idea in one sentence:** Orange stands for Ediz, so the colour that carries the name also marks Ediz's part in every project.

A reader of project pages usually wonders what the person did themselves. Here the answer is visible before reading: the project picture is grey, the part Ediz made is orange, and the role is highlighted in the same orange. The switch "Show only my part" fades out everything else.

**Rejected ideas**
- *How much time do you have?* One control shows each project for ten seconds, one minute or in full. Useful, but it hides content, and it has no picture of its own.
- *Before and after:* a slider on each project from the problem to the result. Clear for some projects, but many have no "before" picture.

**Colour.** White page, near-black text, grey pictures, one orange (`#ff5a1f`) with one meaning. It is never used for links or decoration. Text on it is near-black (5.7:1). White text on it would fail, so it is not used. Contact is orange because it is also "Ediz". The colour is always backed by the words "My part" or "Role".

**Type.** Schibsted Grotesk (OFL, one variable file, 47 KB), drawn for a news publisher: heavy enough to carry the name, plain enough for small text. The name takes about 28% of the window width at 1440 px, its block 40%.

**Grid.** One line at 40% of the width. The name block ends there, pictures start or end there, and text aligns to it. Landscape pictures take the wide side; portrait and square pictures take the narrow side. The rhythm comes from the material, not from a card grid.

**No image.** The sentence is set large in the picture's place, with the role as the orange area. It also suits work that has no visible surface.

**Motion.** Two movements: the rest of the picture fades (0.35 s), and on page change the name block shrinks to the name tag while the picture moves along (0.35 s). Both are off with reduced motion. The switch is a checkbox and CSS, so it works without JavaScript.

**In the real site**
- Each picture needs four numbers (`--x --y --w --h`) for the marked area, and an honest decision about what was Ediz's own work. For solo projects, mark the most important part or the whole picture.
- `.dark` on a picture suits dark screenshots; `.at-top` moves the tab inside if the area starts at the top edge.
- Each project gets its own transition name; the prototype only connects project 1.
- The only script handles `?photo` and disappears.
- Real CV, email, legal and profile addresses replace the placeholder links.
