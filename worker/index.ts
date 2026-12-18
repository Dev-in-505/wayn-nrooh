interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  FILES: R2Bucket;
  SESSION_SECRET?: string;
  ADMIN_PASSWORD?: string;
  ADMIN_PASSWORD_HASH?: string;
}

const COOKIE_NAME = 'tp_admin_session';
const MAX_AGE = 60 * 60 * 24 * 3;

function json(data: unknown, status = 200, extraHeaders: HeadersInit = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      ...extraHeaders,
    },
  });
}

function timingSafeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function sha256Hex(input: string) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function signToken(payload: string, secret: string) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload));
  const hex = Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, '0')).join('');
  return `${payload}.${hex}`;
}

async function verifyToken(token: string | null, secret: string) {
  if (!token || !secret) return false;
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [prefix, expStr, sig] = parts;
  if (prefix !== 'admin') return false;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) return false;
  const expected = await signToken(`${prefix}.${expStr}`, secret);
  return timingSafeEqual(token, expected) && sig.length === 64;
}

function getCookie(req: Request, name: string) {
  const raw = req.headers.get('Cookie') || '';
  for (const part of raw.split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return decodeURIComponent(v.join('='));
  }
  return null;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const secret = env.SESSION_SECRET || '';

    if (url.pathname === '/api/auth/login' && request.method === 'POST') {
      const body = await request.json().catch(() => ({})) as { password?: string };
      const password = String(body.password || '');
      if (!secret) return json({ error: 'لم يتم ضبط SESSION_SECRET على الخادم.' }, 500);

      let valid = false;
      if (env.ADMIN_PASSWORD_HASH) {
        const digest = await sha256Hex(password);
        valid = timingSafeEqual(digest, env.ADMIN_PASSWORD_HASH.toLowerCase());
      } else if (env.ADMIN_PASSWORD) {
        valid = timingSafeEqual(password, env.ADMIN_PASSWORD);
      } else {
        return json({ error: 'لم يتم ضبط كلمة مرور الإدارة على الخادم.' }, 500);
      }

      if (!valid) return json({ error: 'كلمة المرور غير صحيحة.' }, 401);

      const exp = Math.floor(Date.now() / 1000) + MAX_AGE;
      const token = await signToken(`admin.${exp}`, secret);
      return json(
        { ok: true },
        200,
        {
          'Set-Cookie': `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; Max-Age=${MAX_AGE}; HttpOnly; Secure; SameSite=Strict`,
        }
      );
    }

    if (url.pathname === '/api/auth/logout' && request.method === 'POST') {
      return json({ ok: true }, 200, {
        'Set-Cookie': `${COOKIE_NAME}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Strict`,
      });
    }

    if (url.pathname === '/api/auth/session' && request.method === 'GET') {
      const authenticated = await verifyToken(getCookie(request, COOKIE_NAME), secret);
      return json({ authenticated });
    }

    if (url.pathname === '/api/site' && request.method === 'GET') {
      const row = await env.DB.prepare('SELECT payload_json, updated_at FROM site_state WHERE id = 1').first<{ payload_json: string; updated_at: string }>();
      return json({ data: row ? JSON.parse(row.payload_json) : null, updatedAt: row?.updated_at || null });
    }

    if (url.pathname === '/api/messages' && request.method === 'POST') {
      const body = await request.json().catch(() => ({})) as Record<string, string>;
      const senderName = String(body.senderName || '').trim().slice(0, 120);
      const senderEmail = String(body.senderEmail || '').trim().slice(0, 160);
      const subject = String(body.subject || '').trim().slice(0, 180);
      const messageBody = String(body.body || '').trim().slice(0, 2500);
      if (!senderName || !senderEmail || !messageBody) {
        return json({ error: 'يرجى تعبئة الاسم والبريد الإلكتروني والرسالة.' }, 400);
      }
      const id = crypto.randomUUID();
      await env.DB.prepare(
        'INSERT INTO messages (id, sender_name, sender_email, subject, body, is_read) VALUES (?, ?, ?, ?, ?, 0)'
      ).bind(id, senderName, senderEmail, subject || 'رسالة تواصل', messageBody).run();
      return json({ ok: true, id }, 201);
    }

    // حماية جميع مسارات الإدارة والرفع
    if (url.pathname.startsWith('/api/admin/')) {
      const authenticated = await verifyToken(getCookie(request, COOKIE_NAME), secret);
      if (!authenticated) return json({ error: 'غير مصرح بالدخول.' }, 401);

      if (url.pathname === '/api/admin/site' && request.method === 'PUT') {
        const body = await request.json().catch(() => null);
        if (!body) return json({ error: 'بيانات غير صالحة.' }, 400);
        const serialized = JSON.stringify(body);
        await env.DB.prepare(
          `INSERT INTO site_state (id, payload_json, updated_at) VALUES (1, ?, datetime('now'))
           ON CONFLICT(id) DO UPDATE SET payload_json = excluded.payload_json, updated_at = datetime('now')`
        ).bind(serialized).run();
        return json({ ok: true });
      }

      if (url.pathname === '/api/admin/messages' && request.method === 'GET') {
        const { results } = await env.DB.prepare('SELECT * FROM messages ORDER BY created_at DESC LIMIT 100').all();
        return json({ messages: results });
      }

      if (url.pathname.startsWith('/api/admin/messages/') && request.method === 'DELETE') {
        const id = url.pathname.split('/').pop() || '';
        await env.DB.prepare('DELETE FROM messages WHERE id = ?').bind(id).run();
        return json({ ok: true });
      }

      if (url.pathname === '/api/admin/upload' && request.method === 'POST') {
        const form = await request.formData();
        const file = form.get('file');
        const title = String(form.get('title') || 'مستند مهني').slice(0, 140);
        const sectionKey = String(form.get('sectionKey') || 'general').slice(0, 60);
        if (!(file instanceof File)) return json({ error: 'لم يتم إرفاق ملف.' }, 400);
        if (file.size > 15 * 1024 * 1024) return json({ error: 'الحد الأقصى للملف 15MB.' }, 400);
        const allowed = new Set(['application/pdf', 'image/jpeg', 'image/png', 'image/webp']);
        if (!allowed.has(file.type)) return json({ error: 'صيغة الملف غير مدعومة.' }, 400);

        const ext = file.type === 'application/pdf' ? 'pdf' : file.type.split('/')[1];
        const key = `uploads/${Date.now()}-${crypto.randomUUID()}.${ext}`;
        await env.FILES.put(key, await file.arrayBuffer(), { httpMetadata: { contentType: file.type } });

        const id = crypto.randomUUID();
        await env.DB.prepare(
          'INSERT INTO media_files (id, r2_key, title, section_key, mime_type, size_bytes, is_public) VALUES (?, ?, ?, ?, ?, ?, 1)'
        ).bind(id, key, title, sectionKey, file.type, file.size).run();

        return json({ ok: true, id, key, url: `/api/files/${encodeURIComponent(key)}` }, 201);
      }
    }

    if (url.pathname.startsWith('/api/files/') && request.method === 'GET') {
      const key = decodeURIComponent(url.pathname.replace('/api/files/', ''));
      if (!key.startsWith('uploads/') || key.includes('..')) return json({ error: 'مسار غير صالح.' }, 400);
      const obj = await env.FILES.get(key);
      if (!obj) return new Response('Not Found', { status: 404 });
      return new Response(obj.body, {
        headers: {
          'Content-Type': obj.httpMetadata?.contentType || 'application/octet-stream',
          'Cache-Control': 'public, max-age=86400',
          'X-Content-Type-Options': 'nosniff',
        },
      });
    }

    return env.ASSETS.fetch(request);
  },
};