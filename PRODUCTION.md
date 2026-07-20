# Production Guide — Trident Energy

## Runtime model

| Layer | Technology | Notes |
|---|---|---|
| Hosting | Vercel (Node.js serverless) | App Router + API routes |
| CMS data | PostgreSQL + Prisma | Single `CmsDocument` JSONB row (`id=main`) |
| Media | Vercel Blob | Public URLs; WebP variants generated with Sharp |
| Auth | JWT HttpOnly cookie | `ADMIN_SESSION_SECRET` / `JWT_SECRET` |
| Email | Nodemailer | Configured via Admin SMTP or env |
| Edge | `middleware.ts` | Protects `/admin` and `/api/admin/*` |

## What was removed for Vercel

- ❌ Writing `cms-data/database.json` at runtime
- ❌ Writing files under `public/uploads`
- ❌ Relying on ephemeral serverless disk for persistence

## Environment variables (complete list)

See also `.env.example`.

### Required for a working production CMS

```
NEXT_PUBLIC_SITE_URL
DATABASE_URL
ADMIN_SESSION_SECRET
BLOB_READ_WRITE_TOKEN
ADMIN_USERNAME
ADMIN_PASSWORD
```

### Recommended

```
JWT_SECRET                 # optional alias of ADMIN_SESSION_SECRET
ADMIN_SESSION_TTL          # default 8h
NEXT_PUBLIC_CONTACT_EMAIL
NEXT_PUBLIC_CONTACT_PHONE
CONTACT_EMAIL
CONTACT_WEBHOOK_URL
```

### SMTP (env or Admin UI)

```
SMTP_HOST
SMTP_PORT
SMTP_USER
SMTP_PASS
```

Admin → Integrations → SMTP can also store credentials inside the CMS database.

### Analytics / WhatsApp (env or Admin UI)

```
GOOGLE_ANALYTICS_ID
GOOGLE_TAG_MANAGER_ID
GOOGLE_SITE_VERIFICATION
WHATSAPP_NUMBER
```

## Database operations

```bash
# Apply migrations (also runs on Vercel build)
npm run db:migrate

# Seed from JSON backup / cms-data/database.json
npm run db:seed

# Inspect data
npm run db:studio
```

### Neon connection tips

- Prefer the **pooled** connection string for `DATABASE_URL` on Vercel
- Add `?sslmode=require` if not already present
- Keep a separate direct URL for local `prisma migrate` if pooler rejects DDL

## Media uploads

- Max size: 20 MB
- Allowed: PNG, JPEG, WebP, GIF, SVG, PDF, DOC/DOCX, MP4
- Images get an optimized WebP variant uploaded alongside the original
- Deleting media removes Blob objects when URLs point at Vercel Blob

## Caching & performance

- Static brand assets (`/images`, `/videos`, `/brand`) use long-cache immutable headers
- Next Image: AVIF/WebP, 30-day `minimumCacheTTL`
- Security headers + CSP configured in `next.config.ts`
- Compression enabled (`compress: true`)
- Fonts: `display: swap` via `next/font`

## Security checklist

1. Never commit `.env` / `.env.local`
2. Use a long random `ADMIN_SESSION_SECRET` (48+ bytes)
3. Change bootstrap `ADMIN_PASSWORD` after first login
4. Prefer Admin user passwords over long-lived env bootstrap credentials
5. Enable 2FA for admin users when ready (supported in CMS)
6. Restrict who has Vercel + DB access

## Backups

- **Admin → Backup**: download full CMS JSON
- Neon/Supabase: enable automated database backups
- Blob: enable versioning / retention per Vercel plan if needed

## Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Admin saves fail | Missing `DATABASE_URL` or migrate not run | Set URL; redeploy so `migrate deploy` runs |
| Upload fails | Missing `BLOB_READ_WRITE_TOKEN` | Create Blob store; add token; redeploy |
| Login fails in prod | Missing session secret | Set `ADMIN_SESSION_SECRET` |
| Stale public content | Warm instance cache (15s) | Wait briefly or hard refresh |
| Build OK, CMS empty | Never seeded | Open site once (auto-seed) or `npm run db:seed` |

## Local development without Postgres

`npm run build` and public page rendering work without `DATABASE_URL` by serving **in-memory defaults** (read-only).  
Any write (admin save, contact persistence, upload metadata) requires PostgreSQL.
