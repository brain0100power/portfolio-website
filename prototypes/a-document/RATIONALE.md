# Concept A: "Document"

**Idea.** One vertical axis runs through every page: left of it stands when something was and what it looks like, right of it what there is to say about it.

Section headings sit at the page edge and stay in view while their section scrolls. So there are three positions with one meaning each: edge = where you are, left of the axis = date and image, right of the axis = text and links. No lines or boxes are needed to show what belongs together.

**Type.** Atkinson Hyperlegible Next (Braille Institute, OFL), one variable file of 34 KB. It was drawn so that similar characters (I, l, 1, 0, O) cannot be confused, which is what a technical document needs, and it has its own voice without looking like code. Hierarchy comes from size and two weights.

**Colour.** White, a near-black green-tinted ink, one grey, one green. Green means "you can go there" and nothing else. Contrast on white: ink 16.7, grey 6.4, green 6.8 to 1.

**Grid.** Below 1100 px the page edge joins the axis; below 640 px there is one column, headings stay at the edge and content hangs one step in. Images of any format get the same area and end at the axis, so a project without an image leaves no hole. On large screens everything grows together.

**Motion.** Project title and image move from the list to their place on the project page (320 ms, cross-document View Transition). The name appears in the header once the large one has scrolled away. Nothing else moves. With reduced motion both happen instantly.

**Would change in the real site**

- Every project gets its own page. Here all titles open the same page, "Next project" leads back to the list, and only project 1 has the image transition.
- CV, email, profile, legal links and `?photo` are stand-ins. The photo would be plain HTML and not need a script.
- Responsive image formats, and the image area calculated at build time (older browsers without CSS `sqrt()` currently get one fixed width).
- Phones show only Contact and CV in the header. If the page gets much longer, section links should be added there.
- The typeface has a slashed zero, visible in years. Check with real dates whether that is wanted.
