import { NextResponse } from "next/server";
import { getAdminSession } from "@/cms/auth";
import { can } from "@/cms/permissions";
import {
  newId,
  pushActivity,
  pushNotification,
  readDatabase,
  updateDatabase,
  writeDatabase,
} from "@/cms/store";
import type { BackupRecord, CmsDatabase } from "@/cms/types";
import { migrateDatabase } from "@/cms/migrate";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false }, { status: 401 });
  if (!can(session.role, "backup.manage")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const db = await readDatabase();
  const payload = JSON.stringify(db, null, 2);
  const record: BackupRecord = {
    id: newId("bak"),
    createdAt: new Date().toISOString(),
    trigger: "manual",
    sizeBytes: Buffer.byteLength(payload, "utf8"),
    note: "Manual download",
  };

  await updateDatabase((current) => {
    current.backups = [record, ...(current.backups || [])].slice(0, 50);
  });
  await pushActivity(session.name, "exported", "database backup");
  await pushNotification("success", "Backup complete", "Database export ready");

  return new NextResponse(payload, {
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": `attachment; filename="trident-cms-backup-${Date.now()}.json"`,
    },
  });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false }, { status: 401 });
  if (!can(session.role, "backup.manage")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const db = migrateDatabase(payload) as CmsDatabase;
  await writeDatabase(db);
  await pushActivity(session.name, "restored", "database backup");
  await pushNotification("success", "Restore complete", "CMS database restored");

  return NextResponse.json({ ok: true });
}
