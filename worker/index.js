const ALLOWED_EASTERN_CITIES = new Set([
  'dammam', 'khobar', 'dhahran', 'jubail', 'ahsa', 'qatif',
  'ras_tanura', 'buqayq', 'khafji', 'hafar', 'nairiyah'
]);

const COOKIE_NAME = 'wn_access_token';
const SESSION_MAX_AGE_SEC = 60 * 60 * 24 * 7; // 7 days

const rateLimitStore = new Map();
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 40;

function checkRateLimit(ip, limit = RATE_LIMIT_MAX_REQUESTS) {
  const now = Date.now();
  const entry = rateLimitStore.get(ip) || { count: 0, start: now };
  if (now - entry.start > RATE_LIMIT_WINDOW_MS) {
    rateLimitStore.set(ip, { count: 1, start: now });
    return true;
  }
  if (entry.count >= limit) return false;
  entry.count += 1;
  rateLimitStore.set(ip, entry);
  return true;
}

function securityHeaders(extra = {}) {
  return {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'geolocation=(self), camera=(), microphone=()',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
    'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https:; connect-src 'self'; frame-ancestors 'none';",
    ...extra,
  };
}

function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: securityHeaders({
      'Content-Type': 'application/json; charset=utf-8',
      ...extraHeaders,
    }),
  });
}

function sanitizeText(value, maxLen = 500) {
  if (typeof value !== 'string') return '';
  return value.replace(/[<>]/g, '').trim().slice(0, maxLen);
}

function timingSafeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function hmacSign(message, secret) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(message));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

function getCookie(request, name) {
  const cookieHeader = request.headers.get('Cookie') || '';
  const parts = cookieHeader.split(';');
  for (const part of parts) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return decodeURIComponent(v.join('='));
  }
  return null;
}

async function createSessionToken(secret) {
  const exp = Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SEC;
  const payload = `access.${exp}`;
  const sig = await hmacSign(payload, secret);
  return `${payload}.${sig}`;
}

async function verifySessionToken(token, secret) {
  if (!token || !secret) return false;
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [prefix, expStr, sig] = parts;
  if (prefix !== 'access') return false;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) return false;
  const expected = await hmacSign(`${prefix}.${expStr}`, secret);
  return timingSafeEqual(sig, expected);
}

function renderLockScreen(errorMsg = '') {
  return new Response(`<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>وين نروح؟ | دخول خاص</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; font-family: 'IBM Plex Sans Arabic', system-ui, sans-serif; }
    body {
      margin: 0; min-height: 100vh; display: flex; align-items: center; justify-content: center;
      padding: 20px; color: #fff;
      background: radial-gradient(circle at top left, rgba(255,120,61,0.22), transparent 45%),
                  radial-gradient(circle at bottom right, rgba(38,75,120,0.45), transparent 50%),
                  #080E18;
    }
    .card {
      width: 100%; max-width: 420px; padding: 36px 28px; border-radius: 28px;
      background: rgba(16, 27, 43, 0.72); backdrop-filter: blur(20px);
      border: 1px solid rgba(255,255,255,0.12);
      box-shadow: 0 30px 70px rgba(0,0,0,0.55); text-align: center;
    }
    .badge {
      display: inline-block; padding: 6px 14px; border-radius: 999px; font-size: 11px; font-weight: 700;
      background: rgba(255,120,61,0.16); color: #FF9B6D; border: 1px solid rgba(255,120,61,0.35);
      margin-bottom: 18px;
    }
    h1 { margin: 0 0 8px; font-size: 28px; font-weight: 700; }
    p { margin: 0 0 24px; font-size: 13px; color: rgba(255,255,255,0.7); line-height: 1.7; }
    input {
      width: 100%; padding: 14px 16px; border-radius: 14px; font-size: 15px; outline: none;
      background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.16); color: #fff;
      text-align: center; letter-spacing: 2px; margin-bottom: 12px; transition: 0.2s;
    }
    input:focus { border-color: #FF783D; background: rgba(255,255,255,0.12); }
    button {
      width: 100%; padding: 14px; border: 0; border-radius: 14px; cursor: pointer;
      background: linear-gradient(135deg, #FF783D, #E85B1E); color: #fff;
      font-size: 15px; font-weight: 700; box-shadow: 0 12px 28px rgba(255,120,61,0.35);
      transition: transform 0.15s ease, opacity 0.15s ease;
    }
    button:hover { opacity: 0.95; transform: translateY(-1px); }
    .err {
      background: rgba(239,68,68,0.18); border: 1px solid rgba(239,68,68,0.4);
      color: #FCA5A5; font-size: 12px; padding: 10px 12px; border-radius: 12px; margin-bottom: 14px;
    }
    .foot { margin-top: 20px; font-size: 11px; color: rgba(255,255,255,0.45); }
  </style>
</head>
<body>
  <form class="card" method="POST" action="/auth/unlock">
    <div class="badge">دخول خاص • PRIVATE ACCESS</div>
    <h1>وين نروح؟</h1>
    <p>المنصة محمية بكلمة سر في مرحلة المعاينة الخاصة.<br/>أدخل رمز الدخول للمتابعة.</p>
    ${errorMsg ? `<div class="err">${errorMsg}</div>` : ''}
    <input type="password" name="password" placeholder="أدخل كلمة السر" required autofocus />
    <button type="submit">دخول إلى المنصة</button>
    <div class="foot">WAYN NROOH — المنطقة الشرقية</div>
  </form>
</body>
</html>`, {
    status: errorMsg ? 401 : 200,
    headers: securityHeaders({ 'Content-Type': 'text/html; charset=utf-8' }),
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const sessionSecret = env.SESSION_SECRET || env.SITE_PASSWORD || '';

    // 1) معالجة تسجيل الدخول بكلمة سر الموقع
    if (url.pathname === '/auth/unlock' && request.method === 'POST') {
      if (!checkRateLimit(`login:${ip}`, 10)) {
        return renderLockScreen('محاولات كثيرة. انتظر دقيقة ثم حاول مجددًا.');
      }
      if (!env.SITE_PASSWORD) {
        return renderLockScreen('لم يتم ضبط SITE_PASSWORD في إعدادات Cloudflare بعد.');
      }
      const formData = await request.formData();
      const inputPassword = String(formData.get('password') || '');
      if (!timingSafeEqual(inputPassword, env.SITE_PASSWORD)) {
        return renderLockScreen('كلمة السر غير صحيحة، حاول مرة أخرى.');
      }
      const token = await createSessionToken(sessionSecret);
      return new Response(null, {
        status: 302,
        headers: securityHeaders({
          Location: '/',
          'Set-Cookie': `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; Max-Age=${SESSION_MAX_AGE_SEC}; HttpOnly; Secure; SameSite=Strict`,
        }),
      });
    }

    // 2) تسجيل الخروج / قفل الموقع
    if (url.pathname === '/auth/logout') {
      return new Response(null, {
        status: 302,
        headers: securityHeaders({
          Location: '/',
          'Set-Cookie': `${COOKIE_NAME}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Strict`,
        }),
      });
    }

    // 3) التحقق من جلسة الدخول قبل إظهار أي صفحة أو API
    const token = getCookie(request, COOKIE_NAME);
    const isAuthenticated = await verifySessionToken(token, sessionSecret);

    if (!isAuthenticated) {
      if (url.pathname.startsWith('/api/')) {
        return jsonResponse({ error: 'الموقع مقفل بكلمة سر. يرجى تسجيل الدخول أولاً.' }, 401);
      }
      return renderLockScreen();
    }

    // 4) حماية معدل الطلبات للـ API
    if (url.pathname.startsWith('/api/')) {
      if (!checkRateLimit(ip)) {
        return jsonResponse({ error: 'تم تجاوز الحد المسموح من الطلبات، حاول بعد دقيقة.' }, 429);
      }
      try {
        if (url.pathname === '/api/health' && request.method === 'GET') {
          return jsonResponse({ status: 'ok', region: 'Eastern Province', protected: true, mode: env.ENVIRONMENT || 'beta' });
        }

        if (url.pathname === '/api/cities' && request.method === 'GET') {
          if (!env.DB) return jsonResponse({ cities: [] });
          const { results } = await env.DB.prepare(
            'SELECT id, name_ar, name_en, description, hero_image_url FROM cities WHERE is_active = 1 ORDER BY sort_order ASC'
          ).all();
          return jsonResponse({ cities: results });
        }

        if (url.pathname === '/api/events' && request.method === 'GET') {
          if (!env.DB) return jsonResponse({ events: [] });
          const city = sanitizeText(url.searchParams.get('city') || '', 40);
          const category = sanitizeText(url.searchParams.get('category') || '', 40);
          const today = new Date().toISOString().slice(0, 10);

          let query = "SELECT * FROM events WHERE status = 'published' AND (end_date IS NULL OR end_date >= ?)";
          const params = [today];
          if (city && city !== 'all') {
            if (!ALLOWED_EASTERN_CITIES.has(city)) return jsonResponse({ error: 'المنصة مخصصة للمنطقة الشرقية فقط.' }, 400);
            query += ' AND city_id = ?';
            params.push(city);
          }
          if (category && category !== 'all') {
            query += ' AND category_id = ?';
            params.push(category);
          }
          query += ' ORDER BY is_featured DESC, created_at DESC LIMIT 100';
          const { results } = await env.DB.prepare(query).bind(...params).all();
          return jsonResponse({ events: results });
        }

        return jsonResponse({ error: 'المسار غير موجود.' }, 404);
      } catch {
        return jsonResponse({ error: 'حدث خطأ داخلي.' }, 500);
      }
    }

    // 5) تمرير ملفات الواجهة للمستخدم الموثق فقط
    const assetResponse = await env.ASSETS.fetch(request);
    const headers = new Headers(assetResponse.headers);
    Object.entries(securityHeaders()).forEach(([k, v]) => headers.set(k, v));
    return new Response(assetResponse.body, {
      status: assetResponse.status,
      statusText: assetResponse.statusText,
      headers,
    });
  },
};
