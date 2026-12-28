# Portfolio website of Ediz Köller

A static site built with [Astro](https://astro.build). Needs Node 22.23.4 or newer.

## Run

```sh
npm install
npm run dev                               # development server
npm run build                             # finished site in dist/
npm run preview                           # look at the finished site
npm run check                             # types, lint, contrast, preview image, maths font
npx playwright install firefox webkit     # once; Edge must be installed
npm test                                  # builds, then tests in Edge, Firefox and WebKit
npm run preview-image                     # after changing name, degree or colours
npm run placeholders                      # what still has to be filled in
```

How to change texts, projects, formulas, pictures and colours: [docs/GUIDE.md](docs/GUIDE.md).

Fonts: Besley (SIL Open Font License) and a selection from Latin Modern Math (GUST Font License);
the licences are next to the files in `public/fonts/`.
