const ALLOWED_EASTERN_CITIES = new Set([
  'dammam', 'khobar', 'dhahran', 'jubail', 'ahsa', 'qatif',
  'ras_tanura', 'buqayq', 'khafji', 'hafar', 'nairiyah'
]);

const rateLimitStore = new Map();
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 60;

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = rateLimitStore.get(ip) || { count: 0, start: now };
  if (now - entry.start > RATE_LIMIT_WINDOW_MS) {
    rateLimitStore.set(ip, { count: 1, start: now });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) return false;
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
    'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https:; connect-src 'self' https://challenges.cloudflare.com; frame-ancestors 'none';",
    ...extra,
  };
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: securityHeaders({ 'Content-Type': 'application/json; charset=utf-8' }),
  });
}

function sanitizeText(value, maxLen = 500) {
  if (typeof value !== 'string') return '';
  return value.replace(/[<>]/g, '').trim().slice(0, maxLen);
}

function isValidUrl(url) {
  if (!url) return true;
  try {
    const u = new URL(url);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

async function verifyAdminAuth(request, env) {
  const authHeader = request.headers.get('Authorization') || '';
  if (!authHeader.startsWith('Bearer ') || !env.ADMIN_JWT_SECRET) {
    return false;
  }
  const token = authHeader.slice(7).trim();
  const expected = env.ADMIN_JWT_SECRET;
  if (token.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < token.length; i++) {
    diff |= token.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return diff === 0;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';

    if (!url.pathname.startsWith('/api/')) {
      const assetResponse = await env.ASSETS.fetch(request);
      const headers = new Headers(assetResponse.headers);
      const sec = securityHeaders();
      Object.entries(sec).forEach(([k, v]) => headers.set(k, v));
      return new Response(assetResponse.body, {
        status: assetResponse.status,
        statusText: assetResponse.statusText,
        headers,
      });
    }

    if (!checkRateLimit(ip)) {
      return jsonResponse({ error: 'تم تجاوز الحد المسموح من الطلبات، يرجى المحاولة بعد دقيقة.' }, 429);
    }

    try {
      if (url.pathname === '/api/health' && request.method === 'GET') {
        return jsonResponse({ status: 'ok', region: 'Eastern Province', mode: env.ENVIRONMENT || 'beta' });
      }

      if (url.pathname === '/api/cities' && request.method === 'GET') {
        if (!env.DB) return jsonResponse({ cities: [], note: 'D1 not bound yet' });
        const { results } = await env.DB.prepare(
          'SELECT id, name_ar, name_en, description, hero_image_url FROM cities WHERE is_active = 1 ORDER BY sort_order ASC'
        ).all();
        return jsonResponse({ cities: results });
      }

      if (url.pathname === '/api/events' && request.method === 'GET') {
        if (!env.DB) return jsonResponse({ events: [], note: 'D1 not bound yet' });
        const city = sanitizeText(url.searchParams.get('city') || '', 40);
        const category = sanitizeText(url.searchParams.get('category') || '', 40);
        const today = new Date().toISOString().slice(0, 10);

        let query = "SELECT * FROM events WHERE status = 'published' AND (end_date IS NULL OR end_date >= ?)";
        const params = [today];

        if (city && city !== 'all') {
          if (!ALLOWED_EASTERN_CITIES.has(city)) {
            return jsonResponse({ error: 'المنصة مخصصة للمنطقة الشرقية فقط.' }, 400);
          }
          query += ' AND city_id = ?';
          params.push(city);
        }
        if (category && category !== 'all') {
          query += ' AND category_id = ?';
          params.push(category);
        }
        query += ' ORDER BY is_featured DESC, created_at DESC LIMIT 100';

        const stmt = env.DB.prepare(query);
        const { results } = await stmt.bind(...params).all();
        return jsonResponse({ events: results });
      }

      if (url.pathname === '/api/organizer-requests' && request.method === 'POST') {
        const body = await request.json();
        const organizerName = sanitizeText(body.organizer_name, 120);
        const eventTitle = sanitizeText(body.event_title, 160);
        const cityId = sanitizeText(body.city_id, 40);
        const email = sanitizeText(body.email, 160);
        const description = sanitizeText(body.description, 1500);
        const bookingUrl = sanitizeText(body.booking_url || '', 300);

        if (!organizerName || !eventTitle || !email || !description || !ALLOWED_EASTERN_CITIES.has(cityId)) {
          return jsonResponse({ error: 'يرجى تعبئة الحقول المطلوبة واختيار مدينة من المنطقة الشرقية.' }, 400);
        }
        if (!isValidUrl(bookingUrl)) {
          return jsonResponse({ error: 'رابط الحجز غير صالح.' }, 400);
        }

        if (env.DB) {
          await env.DB.prepare(
            `INSERT INTO organizer_requests (organizer_name, organization_name, email, phone, event_title, city_id, event_date, description, booking_url, wants_paid_promotion)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
          )
            .bind(
              organizerName,
              sanitizeText(body.organization_name || '', 120),
              email,
              sanitizeText(body.phone || '', 30),
              eventTitle,
              cityId,
              sanitizeText(body.event_date || '', 30),
              description,
              bookingUrl,
              body.wants_paid_promotion ? 1 : 0
            )
            .run();
        }
        return jsonResponse({ ok: true, message: 'تم استلام طلبك بنجاح وسيتم مراجعته من الإدارة قبل النشر.' }, 201);
      }

      if (url.pathname === '/api/feedback' && request.method === 'POST') {
        const body = await request.json();
        const allowedTypes = new Set(['suggestion', 'bug', 'rating', 'new_city_or_activity', 'waitlist']);
        const type = sanitizeText(body.type, 40);
        if (!allowedTypes.has(type)) {
          return jsonResponse({ error: 'نوع الرسالة غير صالح.' }, 400);
        }
        if (env.DB) {
          await env.DB.prepare(
            'INSERT INTO feedback (type, message, rating, email, consent_updates) VALUES (?, ?, ?, ?, ?)'
          )
            .bind(
              type,
              sanitizeText(body.message || '', 1000),
              Number.isInteger(body.rating) ? Math.min(5, Math.max(1, body.rating)) : null,
              sanitizeText(body.email || '', 160),
              body.consent_updates ? 1 : 0
            )
            .run();
        }
        return jsonResponse({ ok: true, message: 'شكرًا لمشاركتك! تم حفظ رسالتك بنجاح.' }, 201);
      }

      if (url.pathname.startsWith('/api/admin/')) {
        const isAdmin = await verifyAdminAuth(request, env);
        if (!isAdmin) {
          return jsonResponse({ error: 'غير مصرح لك بالوصول.' }, 401);
        }
        if (url.pathname === '/api/admin/requests' && request.method === 'GET') {
          if (!env.DB) return jsonResponse({ requests: [] });
          const { results } = await env.DB.prepare(
            'SELECT * FROM organizer_requests ORDER BY created_at DESC LIMIT 100'
          ).all();
          return jsonResponse({ requests: results });
        }
      }

      return jsonResponse({ error: 'المسار غير موجود.' }, 404);
    } catch (err) {
      return jsonResponse({ error: 'حدث خطأ داخلي غير متوقع.' }, 500);
    }
  },
};
