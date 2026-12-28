/** Switches between the pages of projects without loading another page. */
import { pageRule } from '../lib/pages.ts';

const section = document.getElementById('projects');
const heading = document.getElementById('projects-title');
const rule = document.getElementById('projects-page-rule');

if (section && heading && rule) {
  const total = Number(section.dataset.pages);

  const pageInAddress = (): number => {
    const page = Number(new URLSearchParams(location.search).get('projects'));
    return Number.isInteger(page) && page > 0 && page <= total ? page : 1;
  };

  let current = pageInAddress();

  const show = (page: number): void => {
    if (page === current) return;
    current = page;
    rule.textContent = pageRule(page);
    for (const list of section.querySelectorAll<HTMLElement>('.project-page')) {
      list.classList.toggle('entering', list.dataset.projectsPage === String(page));
    }
  };

  section.addEventListener('click', (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[data-to]');
    // Only a plain click stays here; everything else opens the address as usual.
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const page = Number(link.dataset.to);
    if (page !== current) {
      history.pushState(null, '', page === 1 ? location.pathname : `${location.pathname}?projects=${page}`);
      show(page);
    }
    const { top, bottom } = heading.getBoundingClientRect();
    if (top < 0 || bottom > window.innerHeight) heading.scrollIntoView();
    heading.focus({ preventScroll: true });
  });

  window.addEventListener('popstate', () => {
    const focusInside = section.contains(document.activeElement);
    show(pageInAddress());
    // The focused link may just have been hidden.
    if (focusInside && !document.activeElement?.getClientRects().length) heading.focus({ preventScroll: true });
  });
}
