# Requirements

## Goal

The site shows professionals who Ediz Köller is, what they do and which projects they have built.
It should lead to someone employing them. CV and contact are directly reachable from every page.

## Content

- Order of importance: who, projects, achievements, experience, contact.
- Confirmed facts: name "Ediz Köller"; "Diplom-Informatiker" (German degree in computer science); lives in Germany.
- Everything else (CV, projects, achievements, links, images, contact details) is a placeholder that the owner replaces later in one central place.
- Projects are currently personal technical projects and write-ups, made alone or in a small group. Work projects may follow later. The design must not assume clients, employers or a team.
- The Projects section is split into pages of four, so it stays the same length however many projects are added. Switching pages happens in place on the home page, without loading another page. The address changes with it (`/?projects=2`), so links and the back button work. Without JavaScript, all projects are listed.
- Project pages can contain mathematical notation in LaTeX style: inline, as separate formulas, and numbered.
- A photo may come later. The design works with and without one, and leaves no gap without it.
- Mini tools or demos are not required.
- English only. No multi-language support.

## Look and feel

- Simple, clean, not overengineered; must not look AI-generated or like a template.
- References the owner likes: dorianko.ch, teismar.de. Learn from their clarity, do not copy their look.
- "Exceptional" means very good typography, precise details and one central idea, not many effects.
- Animations and page transitions are short and subtle.
- The colour palette is set in one file. Changing it changes the whole site, including favicon and placeholder pictures.
- Light and dark mode. The site follows the system setting; a button in the header changes it and the choice is remembered on the device.

## Operation

- Static site, free hosting, own domain later (entered in a single place), no tracking.
- The owner does the launch. We deliver a finished, locally tested site and a short guide.
- Privacy policy and Impressum (legal notice) exist as drafts but are switched off: not reachable and not linked. The owner decides whether and when to use them. Never ask for or add their postal address or phone number.

## Quality gates

- **Visual:** distinctiveness, hierarchy, typography, consistency and detail each rated at least 4 of 5 by the independent reviewer; then the owner decides.
- **Design system:** no colours, spacing, font sizes or durations outside the tokens.
- **Function:** all links and core flows tested, no console errors, content readable without JavaScript.
- **Motion:** smooth, interruptible, never blocks input; `prefers-reduced-motion` fully supported.
- **Browsers:** current and previous major versions of Chrome, Edge, Firefox and Safari. Core flows and layout pass in Chromium, Firefox and WebKit.
- **Display:** 360, 390, 768, 1024, 1440, 1920, 2560 and 3840 px without overflow; usable at 200% zoom.
- **4K:** tested at 3840 × 2160 unscaled and at 150% and 200% system scaling; type and layout grow, line length stays readable, images stay sharp.
- **Performance (mobile, lab):** Lighthouse ≥ 95, LCP ≤ 2.0 s, CLS ≤ 0.05, initial JavaScript ≤ 60 KB gzipped.
- **Accessibility:** WCAG 2.2 AA as the target, 0 axe violations, fully operable by keyboard.
- **SEO:** title, description, preview image, sitemap and structured data, only with confirmed facts.
- **Code and stability:** type check, lint and build without errors; browser tests pass three times in a row.

At most two autonomous correction rounds per work package. If a defect survives twice, ask the owner.
