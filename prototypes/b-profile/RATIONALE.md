# Concept B: "Ask every project"

**Idea.** Ask one question and every project answers at once: the answer you asked for becomes large, and the page takes the colour of the question.

A visitor with one minute compares projects on one point at a time. The bar offers three questions (What does it do? Your role? Built with?). Nothing is hidden: the other two answers stay readable below the large one. A project without an image takes part fully, because the answers are text.

**Type.** Mona Sans (OFL), one variable file, 96 KB, Latin subset. The width axis gives the name and titles a wide, confident cut and running text a normal one, so one family is enough.

**Colour.** Colour carries meaning. Yellow is "what it does", pink is "role", green is "built with". The project page uses the same code for the same three facts. All text on these colours is near-black. Contrast: yellow 12.5, pink 9.9, green 10.8, white text on ink 18.5.

**Grid.** Label column, answer column, image. The same left edge runs through intro, questions, projects, achievements and experience. On wide windows, images keep their own format and share one height, so the formats form the stepped right side. Sizes grow with the window up to 4K.

**Motion.** The chosen answer grows for 0.28 s and the colour fades for 0.3 s. On a page change, the title and image of project 1 move to their new place. All of it is off under `prefers-reduced-motion`.

**Technique.** The interaction is a native radio group and CSS `:has()`, without JavaScript. Browsers without `:has()` hide the question bar and show all facts. The only script reads `?photo`, and it goes away in the real site.

**Would change in the real site**

- All four projects link to the same sample page here; each gets its own page and its own transition names.
- Contact, CV, profile and legal links are placeholders that jump to the contact section.
- Real images need `object-fit: cover`, `srcset`, and width and height attributes.
- The dark image blocks are placeholders. Real screenshots will change the colour balance, so the three colours should be checked again with them.
- "Built with" answers work best as three to five names; long lists weaken the comparison.
- The question labels and "Ask every project" are proposed wording.
