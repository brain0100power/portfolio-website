/** Turns src/config/palette.ts into CSS custom properties, and sets a stored theme before the first paint. */
import { type Colours, palette } from '../config/palette.ts';

const properties = (colours: Colours): string =>
  Object.entries(colours)
    .map(([name, value]) => `--${name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}:${value}`)
    .join(';');

const light = `color-scheme:light;${properties(palette.light)}`;
const dark = `color-scheme:dark;${properties(palette.dark)}`;

export const paletteCss = [
  `:root{${light}}`,
  `@media (prefers-color-scheme:dark){:root{${dark}}}`,
  `:root[data-theme="light"]{${light}}`,
  `:root[data-theme="dark"]{${dark}}`,
].join('');

const pageColours = JSON.stringify({ light: palette.light.page, dark: palette.dark.page });

/** Plain JavaScript: it runs inline in the head, before anything is drawn. */
export const themeBootScript = `(function(){var d=document,r=d.documentElement;r.classList.add('js');try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){r.dataset.theme=t;var c=${pageColours}[t];d.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.content=c})}}catch(e){}})()`;
