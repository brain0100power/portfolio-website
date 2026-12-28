import { site } from '../config/site.ts';

export const emailHref = site.email.startsWith('[') ? '#' : `mailto:${site.email}`;
