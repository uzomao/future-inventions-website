// Sanity calls this when something is published. It clears Netlify's saved copies of the pages,
// so the next visit shows the new content. No deploy happens.
import { createHmac, timingSafeEqual } from 'node:crypto';
import { purgeCache } from '@netlify/functions';

// Sanity signs each call with the secret typed into its webhook settings.
function signed(header, body, secret) {
  const [, time, signature] = /^t=(\d+),v1=([\w-]+)$/.exec(header || '') || [];
  if (!signature) return false;
  const expected = createHmac('sha256', secret).update(`${time}.${body}`).digest('base64url');
  return expected.length === signature.length && timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
}

export default async (request) => {
  const secret = process.env.SANITY_WEBHOOK_SECRET;
  if (!secret) return new Response('SANITY_WEBHOOK_SECRET is not set in Netlify.', { status: 503 });
  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  if (!signed(request.headers.get('sanity-webhook-signature'), await request.text(), secret)) {
    return new Response('Bad signature', { status: 401 });
  }
  await purgeCache({ tags: ['sanity'] });
  return new Response('Saved pages cleared');
};
