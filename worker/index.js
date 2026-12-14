const COOKIE_NAME = 'rf_auth';
const MAX_AGE_SEC = 60 * 60 * 24 * 30; // 30 days

const enc = new TextEncoder();

async function hmacHex(secret, message) {
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(message));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function timingSafeEqual(a, b) {
  const ba = enc.encode(a);
  const bb = enc.encode(b);
  if (ba.length !== bb.length) return false;
  let diff = 0;
  for (let i = 0; i < ba.length; i++) diff |= ba[i] ^ bb[i];
  return diff === 0;
}

function parseCookies(header) {
  const out = {};
  if (!header) return out;
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    out[part.slice(0, idx).trim()] = part.slice(idx + 1).trim();
  }
  return out;
}

function escapeHtmlAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function safeNextPath(raw) {
  if (typeof raw !== 'string') return '/';
  if (!raw.startsWith('/') || raw.startsWith('//')) return '/';
  return raw;
}

function loginPage(errorMsg = '', nextPath = '/') {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Rent Finder — Sign In</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0; min-height: 100vh; display: flex; align-items: center; justify-content: center;
      background: #0b1120; color: #f1f5f9;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      padding: 16px;
    }
    .box {
      width: 100%; max-width: 360px; background: #111827; border: 1px solid #263248;
      border-radius: 16px; padding: 28px 24px; box-shadow: 0 20px 50px rgba(0,0,0,0.45);
    }
    .brand { display: flex; align-items: center; gap: 10px; margin-bottom: 18px; }
    .logo {
      width: 34px; height: 34px; border-radius: 9px; background: #2563eb; color: #fff;
      display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 13px;
    }
    h1 { margin: 0; font-size: 16px; }
    p { margin: 4px 0 0; font-size: 12px; color: #94a3b8; }
    input {
      width: 100%; padding: 11px 12px; border-radius: 10px; border: 1px solid #334155;
      background: #0f172a; color: #f8fafc; font-size: 14px; outline: none; margin-top: 8px;
    }
    input:focus { border-color: #3b82f6; box-shadow: 0 0 0 3px rgba(59,130,246,0.2); }
    button {
      width: 100%; margin-top: 12px; padding: 11px; border-radius: 10px; border: 0;
      background: #2563eb; color: #fff; font-weight: 600; font-size: 14px; cursor: pointer;
    }
    button:hover { background: #1d4ed8; }
    .err {
      margin-top: 10px; padding: 8px 10px; border-radius: 8px; font-size: 12px;
      background: rgba(239,68,68,0.14); border: 1px solid rgba(239,68,68,0.4); color: #fca5a5;
    }
  </style>
</head>
<body>
  <form class="box" method="POST" action="/__login">
    <input type="hidden" name="next" value="${escapeHtmlAttr(safeNextPath(nextPath))}" />
    <div class="brand">
      <div class="logo">RF</div>
      <div>
        <h1>Rent Finder</h1>
        <p>rent.yustynn.xyz · Chiang Mai · Da Nang · Bali · Osaka</p>
      </div>
    </div>
    <input type="password" name="password" placeholder="Enter password" autocomplete="current-password" autofocus required />
    ${errorMsg ? `<div class="err">${errorMsg}</div>` : ''}
    <button type="submit">Unlock</button>
  </form>
</body>
</html>`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const secret = env.SITE_PASSWORD;

    if (!secret) {
      return new Response('SITE_PASSWORD secret is not configured.', { status: 503 });
    }

    const expectedToken = await hmacHex(secret, 'rent-finder-authenticated-v1');

    // Handle password submission
    if (url.pathname === '/__login' && request.method === 'POST') {
      const form = await request.formData();
      const input = String(form.get('password') || '');
      const nextPath = safeNextPath(String(form.get('next') || '/'));
      if (timingSafeEqual(input, secret)) {
        return new Response(null, {
          status: 303,
          headers: {
            Location: nextPath,
            'Set-Cookie': `${COOKIE_NAME}=${expectedToken}; Path=/; Max-Age=${MAX_AGE_SEC}; HttpOnly; Secure; SameSite=Lax`
          }
        });
      }
      return new Response(loginPage('Incorrect password. Please try again.', nextPath), {
        status: 401,
        headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }
      });
    }

    if (url.pathname === '/__logout') {
      return new Response(null, {
        status: 303,
        headers: {
          Location: '/',
          'Set-Cookie': `${COOKIE_NAME}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`
        }
      });
    }

    // Verify signed auth cookie
    const cookies = parseCookies(request.headers.get('Cookie'));
    const token = cookies[COOKIE_NAME] || '';
    const isAuthed = token.length === expectedToken.length && timingSafeEqual(token, expectedToken);

    if (!isAuthed) {
      const accept = request.headers.get('Accept') || '';
      if (url.pathname === '/' || accept.includes('text/html')) {
        return new Response(loginPage('', url.pathname + url.search), {
          status: 401,
          headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }
        });
      }
      return new Response('Unauthorized', { status: 401, headers: { 'Cache-Control': 'no-store' } });
    }

    return env.ASSETS.fetch(request);
  }
};
