import { site } from '../config/site.ts';

export const emailHref = site.email.startsWith('[') ? '#' : `mailto:${site.email}`;

/** Links to other sites and to PDF files open in a new tab, so the visitor keeps this page. */
export function opensNewTab(href: string): boolean {
  if (/\.pdf([?#]|$)/i.test(href)) return true;
  return /^https?:\/\//i.test(href) && !href.startsWith(site.url);
}

export const newTabNote = ' (opens in a new tab)';
