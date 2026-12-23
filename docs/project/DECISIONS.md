# Decisions

- **2026-12-23, working folder:** `D:\dev\portfolio-website`, a fresh clone. OneDrive would sync `node_modules` and can lock files. D: has no OneDrive backup, so GitHub is the backup.
- **2026-12-23, agents:** four native Claude Code subagents (`concept-designer`, `frontend-builder`, `browser-qa`, `independent-reviewer`). Architecture, copy and integration stay in the main session. No extra framework, no persistent agent memory.
- **2026-12-23, language:** English for the site and everything in the project.
- **2026-12-23, launch:** done by the owner later; not part of the project.
- **2026-12-23, versions:** progress is tracked on GitHub. The working branch is pushed after every work package; each approved stage goes to `main` with a version tag.
- **Provisional until the design direction is approved:** Astro with TypeScript, custom CSS with design tokens, Markdown content, native View Transitions with fallback. Reason: finished HTML, JavaScript only where something is interactive.
