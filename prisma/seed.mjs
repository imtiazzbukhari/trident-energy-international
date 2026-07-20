/**
 * Seed PostgreSQL CMS from cms-data/database.json (or create empty marker).
 *
 * Usage:
 *   DATABASE_URL=postgresql://... npm run db:seed
 *   CMS_SEED_FILE=./backup.json DATABASE_URL=... npm run db:seed
 */
import { readFileSync, existsSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { PrismaClient } from "@prisma/client";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const prisma = new PrismaClient();
const DOC_ID = "main";

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is required to seed the CMS database.");
  }

  const seedFile =
    process.env.CMS_SEED_FILE || path.join(root, "cms-data", "database.json");

  if (!existsSync(seedFile)) {
    throw new Error(
      `Seed file not found: ${seedFile}\n` +
        "Export a backup from Admin → Backup, or keep cms-data/database.json for first seed."
    );
  }

  console.log(`Seeding from ${seedFile}`);
  const data = JSON.parse(readFileSync(seedFile, "utf8"));

  await prisma.cmsDocument.upsert({
    where: { id: DOC_ID },
    create: { id: DOC_ID, data },
    update: { data },
  });

  console.log("CMS document seeded successfully (id=main).");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
