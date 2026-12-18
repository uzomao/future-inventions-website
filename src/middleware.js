import { oneRequest } from './lib/request.js';
import { movedTo } from './lib/redirects.js';

export const onRequest = (context, next) => oneRequest(async () => {
  const moved = movedTo(context.url);
  if (moved) return context.redirect(moved, 301);

  const response = await next();
  // Finish the whole page here, so everything it fetches belongs to this visit.
  const page = new Response(response.body && (await response.arrayBuffer()), response);
  if (context.request.method === 'GET' && (page.status === 200 || page.status === 404)) {
    // Netlify keeps a copy until something is published (netlify/functions/sanity-publish.mjs clears it),
    // or for a day, so that "upcoming" and "past" move on by themselves. Browsers always check back.
    page.headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
    // The home page is kept for an hour only, so new Instagram posts appear without anyone publishing.
    const seconds = context.url.pathname === '/' ? 3600 : 86400;
    page.headers.set('Netlify-CDN-Cache-Control', `public, durable, max-age=${seconds}, stale-while-revalidate=604800`);
    page.headers.set('Netlify-Cache-Tag', 'sanity');
  }
  return page;
});
