# Deployment Guide — Trident Energy on Vercel

This project is configured for **one-click Vercel deployment** with PostgreSQL (Neon/Supabase) and Vercel Blob.

## Prerequisites

1. GitHub account + this repo pushed
2. [Vercel](https://vercel.com) account
3. Neon or Supabase PostgreSQL database
4. Vercel Blob store (for CMS media)

---

## 1. Create the database (Neon example)

1. Go to [https://console.neon.tech](https://console.neon.tech)
2. Create a project (region close to your Vercel region, e.g. `US East`)
3. Copy the **connection string** (pooled recommended for serverless)
4. You will set it as `DATABASE_URL` on Vercel

Supabase: Project Settings → Database → Connection string (URI). Prefer the **Transaction** pooler URL for serverless.

---

## 2. Create Vercel Blob storage

1. In the Vercel dashboard → your project (or create after import) → **Storage** → **Blob**
2. Create a store
3. Copy `BLOB_READ_WRITE_TOKEN`

---

## 3. Push to GitHub

```bash
git add -A
git status
git commit -m "Prepare production deployment for Vercel"

# Create repo on GitHub first, then:
git remote add origin https://github.com/YOUR_ORG/tridentenergy.git
git branch -M main
git push -u origin main
```

---

## 4. Import on Vercel

1. [vercel.com/new](https://vercel.com/new) → Import the GitHub repo
2. Framework preset: **Next.js** (auto-detected)
3. Build command is set in `vercel.json`:
   `prisma generate && prisma migrate deploy && next build`
4. Add **Environment Variables** (Production + Preview):

| Variable | Required | Notes |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes | `https://your-domain.com` |
| `DATABASE_URL` | Yes | Neon/Supabase Postgres URL |
| `ADMIN_SESSION_SECRET` | Yes | `openssl rand -base64 48` |
| `JWT_SECRET` | Optional | Alias for session secret |
| `BLOB_READ_WRITE_TOKEN` | Yes* | Required for media uploads |
| `ADMIN_USERNAME` | Recommended | Bootstrap admin username |
| `ADMIN_PASSWORD` | Recommended | Strong password (10+ chars, mixed) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional | Public contact email |
| `NEXT_PUBLIC_CONTACT_PHONE` | Optional | |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS` | Optional | Or configure in Admin |
| `CONTACT_EMAIL` | Optional | Form destination |
| `CONTACT_WEBHOOK_URL` | Optional | Extra delivery channel |
| `GOOGLE_ANALYTICS_ID` | Optional | Or configure in Admin |
| `GOOGLE_TAG_MANAGER_ID` | Optional | |
| `GOOGLE_SITE_VERIFICATION` | Optional | |
| `WHATSAPP_NUMBER` | Optional | Or configure in Admin |
| `ADMIN_SESSION_TTL` | Optional | Default `8h` |

\* Without Blob token the site still deploys; Admin media uploads will fail until it is set.

5. Click **Deploy**

On first deploy, `prisma migrate deploy` creates the `CmsDocument` table. The app auto-seeds default CMS content on first read if the row is empty.

---

## 5. Optional: seed from existing JSON

If you have `cms-data/database.json` or an Admin backup:

```bash
# Locally, pointed at production DB (careful!):
DATABASE_URL="postgresql://..." CMS_SEED_FILE=./cms-data/database.json npm run db:seed
```

Or use **Admin → Backup → Restore** after logging in.

---

## 6. Custom domain

1. Vercel → Project → Settings → Domains
2. Add `tridentenergy.com` / `www`
3. Update `NEXT_PUBLIC_SITE_URL` to match
4. Redeploy

---

## 7. Post-deploy checklist

- [ ] Homepage loads
- [ ] `/admin/login` works with bootstrap credentials
- [ ] Change admin password in Admin → Users
- [ ] Upload a test image (verifies Blob)
- [ ] Submit contact form (verifies DB + optional SMTP)
- [ ] Rotate `ADMIN_PASSWORD` env if used only for bootstrap

---

## CI (GitHub Actions)

`.github/workflows/ci.yml` runs lint + build on push/PR.  
Build does **not** require a live database (CMS falls back to defaults when `DATABASE_URL` is unset). Vercel production builds **do** require `DATABASE_URL` for migrations.
