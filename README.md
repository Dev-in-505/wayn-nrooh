# وين نروح؟ | WAYN NROOH (BETA)

منصة سعودية متخصصة في اكتشاف الفعاليات والأماكن والأنشطة في **المنطقة الشرقية فقط**.

> «كل طلعة حلوة تبدأ من هنا» — «اكتشف الشرقية بطريقة مختلفة»

## التشغيل المحلي
```bash
npm install
npm run dev
```

## النشر على Cloudflare (بعد الربط مع GitHub)
1. أنشئ قاعدة بيانات D1:
   ```bash
   npx wrangler d1 create wayn-nrooh-db
   ```
2. ضع `database_id` في ملف `wrangler.toml`.
3. نفّذ الجداول والبيانات الأولية:
   ```bash
   npm run d1:migrate:remote
   npx wrangler d1 execute wayn-nrooh-db --remote --file=./database/seed.sql
   ```
4. أضف الأسرار بأمان (لا ترفعها على GitHub):
   ```bash
   npx wrangler secret put ADMIN_JWT_SECRET
   npx wrangler secret put TURNSTILE_SECRET_KEY
   ```
5. ابنِ وانشر:
   ```bash
   npm run build
   npx wrangler deploy
   ```
