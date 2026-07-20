/**
 * Legacy helper — CMS now persists to PostgreSQL.
 * Prefer: npm run db:seed
 */
console.log(`
CMS storage has moved to PostgreSQL (Prisma + Neon/Supabase).

1. Set DATABASE_URL in .env
2. Run: npm run db:migrate
3. Seed from your JSON export:
     npm run db:seed

Optional:
  CMS_SEED_FILE=./path/to/backup.json npm run db:seed
`);
