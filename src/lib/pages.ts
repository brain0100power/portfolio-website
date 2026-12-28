/** Shared by the inline script of the home page and src/scripts/project-pages.ts. */

/** The style rule that shows one page of projects and hides the others. */
export const pageRule = (page: number): string =>
  `[data-projects-page]:not([data-projects-page="${page}"]){display:none}`;

/**
 * Plain JavaScript for the head of the home page, so the page named in the address is there
 * at the first paint. Anything but a number of an existing page shows page 1.
 */
export const pageBootScript = (total: number): string =>
  `(function(){var n=Number(new URLSearchParams(location.search).get('projects'));if(!(Number.isInteger(n)&&n>0&&n<=${total}))n=1;var s=document.createElement('style');s.id='projects-page-rule';s.textContent='${pageRule(1).replace('"1"', `"'+n+'"`)}';document.head.append(s)})()`;
