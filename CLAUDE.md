# Portfolio website of Ediz Köller

Read `docs/project/STATUS.md` first. It says where the project stands and what comes next.

## Rules

- English is the project language: website, docs, code comments, commits, agent instructions and reports.
- Simple and clean beats spectacular. Nothing overengineered, nothing that looks AI-generated or like a template.
- Never invent facts about the owner. Unknown content is a visible placeholder in square brackets, such as `[Project title]`.
- This repository is public. Only commit personal information that is also meant to appear on the website. Raw material goes in `private/`, which Git ignores.
- The main session pushes the working branch to GitHub after every work package. Approved stages go to `main` with a version tag. Subagents do not commit or push.
- No website launch, paid services or new dependencies without the owner's approval. The owner does the launch.
- Only one agent edits the website source at a time.

## Where things are

- `docs/project/REQUIREMENTS.md`: requirements and quality gates
- `docs/project/DECISIONS.md`: decisions with reasons
- `docs/project/DESIGN-SYSTEM.md`: binding design system
- `docs/project/FEEDBACK.md`: the owner's feedback
- `docs/project/qa/`: test and review reports
- `src/`: the website; `docs/GUIDE.md` says where to change content, colours and formulas
- `prototypes/`: throwaway concept prototypes, not production code
- `tools/screenshot.mjs`: screenshots in the installed Edge, no dependencies (`node tools/screenshot.mjs --help`)
