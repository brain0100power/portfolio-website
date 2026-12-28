# Stage 3: check of the build-out (2026-12-28)

- `npm run check`: types, lint, contrast, preview image and maths font without errors.
- `npm test`: 128 passed, 4 skipped on purpose (link and head tests run in Edge only). New: a project with code and table (overflow, axe in light and dark, keyboard access to wide code), the longer privacy page, preview image.
- **Dry run of `docs/GUIDE.md`** in a throwaway copy: template copied unchanged as the only project, generated pictures, photo, CV file and an empty list of achievements. The build worked, and the empty section and its header link disappeared. It showed one defect: a wide picture of a single project got the narrow column (fixed).
- Looked at: project with code and table (1440 px light, 390 px dark), legal pages, preview image.
- **Not tested:** how chats and social networks show the preview image (needs a public address), real phones, screen readers.
- **Legal pages** are drafts based on the wording of § 5 DDG and § 25 TDDDG, not legal advice.
