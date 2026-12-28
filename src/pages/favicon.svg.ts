import type { APIRoute } from 'astro';
import { palette } from '../config/palette.ts';

/** The initial on a square in the main colour. */
export const GET: APIRoute = () =>
  new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="${palette.light.fill}"/><path fill="${palette.light.onFill}" d="M8 6h16v7h-2.4l-.6-3.6h-7.4v4.9h3.6l.5-2.3h2v7.8h-2l-.5-2.4h-3.6v5.2H21l.8-3.9h2.4V26H8v-2.4l2-.5V8.9l-2-.5z"/></svg>`,
    { headers: { 'Content-Type': 'image/svg+xml' } },
  );
