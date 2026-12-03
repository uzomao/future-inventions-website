// Asks for a password before any page or file of the preview site is served.
// The password is the PREVIEW_PASSWORD environment variable, set in Netlify, never in the code.
// Any username is accepted. Remove this file before launch.
export default async (request) => {
  const password = Netlify.env.get('PREVIEW_PASSWORD');
  // Without a password set, stay closed rather than showing the site to everyone.
  if (!password) return new Response('Preview password is not set up yet.', { status: 503, headers: { 'cache-control': 'no-store' } });

  if (await same(given(request), password)) return; // carry on to the page

  return new Response('This preview needs a password.', {
    status: 401,
    headers: { 'www-authenticate': 'Basic realm="Future Inventions preview", charset="UTF-8"', 'cache-control': 'no-store' }
  });
};

function given(request) {
  const [scheme, value] = (request.headers.get('authorization') || '').split(' ');
  if (!/^basic$/i.test(scheme) || !value) return null;
  try {
    const text = new TextDecoder().decode(Uint8Array.from(atob(value), (c) => c.charCodeAt(0)));
    const colon = text.indexOf(':');
    return colon < 0 ? null : text.slice(colon + 1);
  } catch {
    return null;
  }
}

// Compare fingerprints, so the time taken doesn't hint at the password.
async function same(a, b) {
  if (a === null) return false;
  const [x, y] = await Promise.all([a, b].map(async (s) => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))));
  return x.reduce((diff, byte, i) => diff | (byte ^ y[i]), 0) === 0;
}

export const config = { path: '/*' };
