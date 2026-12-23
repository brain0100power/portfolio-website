# Status

**Stage:** 1, concepts (A and B finished; third concept C requested by the owner, in progress)

## Done

- Stage 0: clone, project files, agent definitions
- Stage 1: concepts A (`prototypes/a-document/`) and B (`prototypes/b-profile/`), check report in `docs/project/qa/stage-1-concepts.md`

## Next

1. Build concept C from `prototypes/c-balance/DIRECTION.md`, then the owner chooses a direction (approval 1). View: `python -m http.server 4173 --bind 127.0.0.1 --directory prototypes`, then http://127.0.0.1:4173/a-document/ and /b-profile/; add `?photo` for the version with a photo
2. Merge the approved stage to `main` and tag it
3. Only then: install the tech stack, write the design system (stage 2)

## Open

- Real content, domain name and photo come from the owner later; they do not block development
