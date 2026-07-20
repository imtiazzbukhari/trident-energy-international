import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { newId, readDatabase, updateDatabase } from "@/cms/store";
import type { BackupRecord } from "@/cms/types";

export const runtime = "nodejs";
export const maxDuration = 60;

/**
 * Scheduled backup endpoint.
 * Secured with CRON_SECRET (Vercel Cron Authorization: Bearer <CRON_SECRET>).
 */
export async function GET(request: Request) {
  const auth = request.headers.get("authorization");
  const secret = process.env.CRON_SECRET;
  if (!secret || auth !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const force = searchParams.get("force") === "1";
  const triggerParam = searchParams.get("trigger");
  const trigger: BackupRecord["trigger"] =
    triggerParam === "weekly" ? "weekly" : "daily";

  const db = await readDatabase();
  if (!force && !db.settings.autoBackupEnabled) {
    return NextResponse.json({ ok: true, skipped: true, reason: "autoBackupEnabled=false" });
  }

  // Weekly cron should only run on Sundays unless forced
  if (trigger === "weekly" && !force) {
    const day = new Date().getUTCDay();
    if (day !== 0) {
      return NextResponse.json({ ok: true, skipped: true, reason: "not Sunday" });
    }
  }

  const payload = JSON.stringify(db);
  const sizeBytes = Buffer.byteLength(payload, "utf8");
  let blobUrl: string | undefined;

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const blob = await put(
        `backups/cms-${trigger}-${Date.now()}.json`,
        payload,
        {
          access: "public",
          contentType: "application/json",
          token: process.env.BLOB_READ_WRITE_TOKEN,
        }
      );
      blobUrl = blob.url;
    } catch {
      /* keep metadata-only backup history */
    }
  }

  const record: BackupRecord = {
    id: newId("bak"),
    createdAt: new Date().toISOString(),
    trigger,
    sizeBytes,
    blobUrl,
    note: blobUrl ? "Stored on Vercel Blob" : "Metadata only (no Blob token)",
  };

  await updateDatabase((current) => {
    current.backups = [record, ...(current.backups || [])].slice(0, 50);
  });

  return NextResponse.json({ ok: true, backup: record });
}
