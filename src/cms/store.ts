import { cache } from "react";
import { Prisma } from "@prisma/client";
import { createDefaultDatabase } from "./defaults";
import { migrateDatabase } from "./migrate";
import { getPrisma } from "@/lib/prisma";
import type {
  ActivityEntry,
  CmsDatabase,
  CollectionKey,
  NotificationEntry,
  RevisionEntry,
} from "./types";

const DOC_ID = "main";
const MEMORY_TTL_MS = 15_000;

let writeQueue: Promise<void> = Promise.resolve();
let memoryCache: { db: CmsDatabase; at: number } | null = null;

function invalidateDbCache() {
  memoryCache = null;
}

function asDatabase(raw: unknown): CmsDatabase {
  return migrateDatabase(raw);
}

/**
 * Build / CI without DATABASE_URL: return in-memory defaults (read-only).
 * Production & admin writes require PostgreSQL via DATABASE_URL.
 */
async function readDatabaseFromStore(): Promise<CmsDatabase> {
  const prisma = getPrisma();
  if (!prisma) {
    if (process.env.NODE_ENV === "production" && process.env.VERCEL) {
      console.warn(
        "[cms] DATABASE_URL missing on Vercel — serving default CMS content (read-only)."
      );
    }
    return createDefaultDatabase();
  }

  try {
    const row = await prisma.cmsDocument.findUnique({ where: { id: DOC_ID } });
    if (!row) {
      const db = createDefaultDatabase();
      try {
        await prisma.cmsDocument.create({
          data: {
            id: DOC_ID,
            data: db as unknown as Prisma.InputJsonValue,
          },
        });
      } catch {
        /* another instance may have created it */
      }
      return db;
    }

    const migrated = asDatabase(row.data);
    if ((row.data as { version?: number })?.version !== 3) {
      await prisma.cmsDocument.update({
        where: { id: DOC_ID },
        data: { data: migrated as unknown as Prisma.InputJsonValue },
      });
    }
    return migrated;
  } catch (error) {
    console.warn(
      "[cms] Database unreachable — serving default CMS content.",
      error instanceof Error ? error.message : error
    );
    return createDefaultDatabase();
  }
}

/** One store read per request (+ short memory TTL across warm requests). */
export const readDatabase = cache(async (): Promise<CmsDatabase> => {
  const now = Date.now();
  if (memoryCache && now - memoryCache.at < MEMORY_TTL_MS) {
    return memoryCache.db;
  }
  const db = await readDatabaseFromStore();
  memoryCache = { db, at: now };
  return db;
});

export async function writeDatabase(db: CmsDatabase): Promise<void> {
  const prisma = getPrisma();
  if (!prisma) {
    throw new Error(
      "DATABASE_URL is required to persist CMS data. Set it to a Neon/Supabase PostgreSQL connection string."
    );
  }

  const payload = db as unknown as Prisma.InputJsonValue;
  writeQueue = writeQueue.then(async () => {
    await prisma.cmsDocument.upsert({
      where: { id: DOC_ID },
      create: { id: DOC_ID, data: payload },
      update: { data: payload },
    });
  });
  await writeQueue;
  invalidateDbCache();
  memoryCache = { db, at: Date.now() };
}

export async function updateDatabase(
  mutator: (db: CmsDatabase) => CmsDatabase | void
): Promise<CmsDatabase> {
  const prisma = getPrisma();
  if (!prisma) {
    throw new Error(
      "DATABASE_URL is required to persist CMS data. Set it to a Neon/Supabase PostgreSQL connection string."
    );
  }

  // Serialize mutations with a row-level lock to avoid lost updates on serverless.
  const next = await prisma.$transaction(async (tx) => {
    await tx.$executeRaw`SELECT id FROM "CmsDocument" WHERE id = ${DOC_ID} FOR UPDATE`;
    const row = await tx.cmsDocument.findUnique({ where: { id: DOC_ID } });
    const current = row ? asDatabase(row.data) : createDefaultDatabase();
    const updated = mutator(current) ?? current;
    await tx.cmsDocument.upsert({
      where: { id: DOC_ID },
      create: {
        id: DOC_ID,
        data: updated as unknown as Prisma.InputJsonValue,
      },
      update: {
        data: updated as unknown as Prisma.InputJsonValue,
      },
    });
    return updated;
  });

  invalidateDbCache();
  memoryCache = { db: next, at: Date.now() };
  return next;
}

export async function getCollection<K extends CollectionKey>(key: K) {
  const db = await readDatabase();
  return db[key];
}

export function isCollectionKey(value: string): value is CollectionKey {
  return [
    "products",
    "solutions",
    "services",
    "industries",
    "projects",
    "partners",
    "careers",
    "resources",
  ].includes(value);
}

export const SINGLETON_KEYS = [
  "hero",
  "about",
  "contact",
  "seo",
  "settings",
  "social",
  "footer",
  "integrations",
  "smtp",
  "whatsapp",
  "company",
] as const;

export type SingletonKey = (typeof SINGLETON_KEYS)[number];

export function isSingletonKey(value: string): value is SingletonKey {
  return (SINGLETON_KEYS as readonly string[]).includes(value);
}

export function newId(prefix: string) {
  return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}

export async function pushActivity(
  actor: string,
  action: string,
  target: string
) {
  await updateDatabase((db) => {
    const entry: ActivityEntry = {
      id: newId("act"),
      actor,
      action,
      target,
      createdAt: new Date().toISOString(),
    };
    db.activity = [entry, ...db.activity].slice(0, 200);
  });
}

export async function pushNotification(
  type: NotificationEntry["type"],
  title: string,
  message: string
) {
  await updateDatabase((db) => {
    const entry: NotificationEntry = {
      id: newId("ntf"),
      type,
      title,
      message,
      read: false,
      createdAt: new Date().toISOString(),
    };
    db.notifications = [entry, ...db.notifications].slice(0, 100);
  });
}

export async function pushRevision(
  entityType: string,
  entityId: string,
  snapshot: unknown,
  editor: string,
  note?: string
) {
  await updateDatabase((db) => {
    const entry: RevisionEntry = {
      id: newId("rev"),
      entityType,
      entityId,
      snapshot,
      editor,
      createdAt: new Date().toISOString(),
      note,
    };
    db.revisions = [entry, ...db.revisions].slice(0, 500);
  });
}
