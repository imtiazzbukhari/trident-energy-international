# Trident Energy International

Premium enterprise website for Trident Energy International — critical power infrastructure, UPS systems, battery energy storage, telecom power, and renewable energy.

## Stack

- **Next.js 15** (App Router) + React 19 + TypeScript
- **Tailwind CSS 4** + Framer Motion + GSAP
- **PostgreSQL** via Prisma ORM (Neon / Supabase)
- **Vercel Blob** for CMS media uploads
- Custom Admin CMS (JWT cookie sessions)

## Quick start

```bash
cp .env.example .env.local
# Fill DATABASE_URL, ADMIN_SESSION_SECRET, and (for uploads) BLOB_READ_WRITE_TOKEN

npm install
npm run db:migrate
npm run db:seed   # optional — imports cms-data/database.json if present
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Admin: `/admin/login`.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Development server (Turbopack) |
| `npm run build` | Production build (`prisma generate` + `next build`) |
| `npm start` | Serve production build |
| `npm run lint` | ESLint |
| `npm run db:migrate` | Apply Prisma migrations |
| `npm run db:seed` | Seed CMS document from JSON |
| `npm run db:studio` | Prisma Studio |
| `npm run optimize:images` | Local image compression utility |

## Documentation

- [DEPLOYMENT.md](./DEPLOYMENT.md) — GitHub + Vercel one-click deploy
- [PRODUCTION.md](./PRODUCTION.md) — production operations, secrets, SMTP, Blob
- [.env.example](./.env.example) — all environment variables

## Architecture (production)

| Concern | Storage |
|---|---|
| CMS content, users, forms | PostgreSQL (`CmsDocument` JSONB via Prisma) |
| Media uploads | Vercel Blob |
| Static brand assets | `public/images`, `public/videos`, `public/brand` |
| Sessions | HttpOnly JWT cookie (`ADMIN_SESSION_SECRET`) |

Local filesystem CMS (`cms-data/database.json`, `public/uploads`) is **not** used in production.

## Brand

| Token | Value |
|---|---|
| Navy / Dark | `#001434` |
| Ink | `#0A1628` |
| Blue | `#0096FF` |
| Green | `#15BE40` |
| Light | `#F4F4F4` |

Typography: Space Grotesk + Inter (+ Noto Sans SC for Chinese).
