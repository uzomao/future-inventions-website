// Shows a password page before any page or file of the preview site is served.
// The password is the PREVIEW_PASSWORD environment variable, set in Netlify, never in the code.
// Remove this file before launch.
const COOKIE = 'fi_preview';
const DAYS = 30;
// The only files visitors may load before logging in: what the password page itself uses.
const OPEN = ['/assets/img/logo-future-inventions.webp', '/fonts/Awoma.otf', '/images/favicon.ico'];

export default async (request) => {
  const url = new URL(request.url);
  if (OPEN.includes(url.pathname)) return;
  // Sanity cannot type a password. The function checks Sanity's signature instead.
  if (url.pathname === '/.netlify/functions/sanity-publish') return;

  const password = Netlify.env.get('PREVIEW_PASSWORD');
  // Without a password set, stay closed rather than showing the site to everyone.
  if (!password) return new Response('Preview password is not set up yet.', { status: 503, headers: { 'cache-control': 'no-store' } });

  if (await loggedIn(request, password)) return; // carry on to the page

  if (request.method !== 'POST') return page(false);

  const typed = await request.formData().then((f) => String(f.get('password') || ''), () => '');
  if (!(await same(typed.trim(), password.trim()))) {
    await new Promise((done) => setTimeout(done, 1000)); // slow down guessing
    return page(true);
  }
  const expires = Date.now() + DAYS * 86400000;
  return new Response(null, {
    status: 303,
    headers: {
      // Back to the page they asked for, always on this site.
      location: url.pathname.replace(/^\/+/, '/') + url.search,
      'set-cookie': `${COOKIE}=${expires}.${await sign(expires, password)}; Path=/; Max-Age=${DAYS * 86400}; HttpOnly; Secure; SameSite=Lax`,
      'cache-control': 'no-store'
    }
  });
};

// The cookie holds an expiry date signed with the password, so changing the password logs everyone out.
async function loggedIn(request, password) {
  const found = (request.headers.get('cookie') || '').match(new RegExp('(?:^|;\\s*)' + COOKIE + '=(\\d+)\\.([0-9a-f]+)'));
  if (!found || Number(found[1]) < Date.now()) return false;
  return same(found[2], await sign(found[1], password));
}

async function sign(text, password) {
  const bytes = (s) => new TextEncoder().encode(s);
  const key = await crypto.subtle.importKey('raw', bytes(password), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', key, bytes(COOKIE + ':' + text)));
}

function hex(buffer) {
  return Array.from(new Uint8Array(buffer), (b) => b.toString(16).padStart(2, '0')).join('');
}

// Compare fingerprints, so the time taken doesn't hint at the password.
async function same(a, b) {
  const [x, y] = await Promise.all([a, b].map(async (s) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))));
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return diff === 0;
}

function page(wrong) {
  return new Response(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Preview | Future Inventions</title>
<link rel="icon" href="/images/favicon.ico" type="image/x-icon">
<style>
  @font-face { font-family: "Awoma"; src: url("/fonts/Awoma.otf") format("opentype"); font-display: swap; }
  * { box-sizing: border-box; }
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 24px; background: #372FD1; color: #14103a; font: 17px/1.5 "DM Sans", system-ui, sans-serif; }
  main { width: 100%; max-width: 420px; background: #fdf4dd; border: 3px solid #14103a; border-radius: 26px; box-shadow: 0 8px 0 #14103a; padding: 32px 28px; text-align: center; }
  img { width: 150px; height: auto; }
  h1 { font: 400 38px/1.1 "Awoma", system-ui, sans-serif; margin: 18px 0 8px; }
  p { margin: 0 0 20px; }
  label { display: block; text-align: left; font: 13px Menlo, monospace; margin-bottom: 6px; }
  input, button { width: 100%; font: inherit; border: 2.5px solid #14103a; border-radius: 50px; padding: 13px 18px; }
  input { background: #fff; margin-bottom: 14px; }
  button { background: #14103a; color: #fff; font: 14px Menlo, monospace; cursor: pointer; }
  :focus-visible { outline: 3px solid #372FD1; outline-offset: 2px; }
  .wrong { color: #a3111b; font-weight: 700; }
</style>
</head>
<body>
<main>
  <img src="/assets/img/logo-future-inventions.webp" alt="Future Inventions">
  <h1>Sneak peek</h1>
  <p>This is a work-in-progress preview of our new website.</p>
  ${wrong ? '<p class="wrong" role="alert">That password didn’t work. Please try again.</p>' : ''}
  <form method="post">
    <label for="password">Password</label>
    <input id="password" name="password" type="password" autocomplete="current-password" autocapitalize="none" required autofocus>
    <button type="submit">Enter the preview →</button>
  </form>
</main>
</body>
</html>`, { status: 401, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
}

export const config = { path: '/*' };
