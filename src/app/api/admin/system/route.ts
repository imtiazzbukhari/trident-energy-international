import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/prisma";
import { readDatabase } from "@/cms/store";
import { resolveSmtp } from "@/cms/env-overrides";

export const runtime = "nodejs";

type HealthStatus = "green" | "red" | "yellow";

function statusFrom(ok: boolean, partial = false): HealthStatus {
  if (ok) return "green";
  if (partial) return "yellow";
  return "red";
}

export async function GET() {
  const { getAdminSession } = await import("@/cms/auth");
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false }, { status: 401 });

  const checks: {
    key: string;
    label: string;
    status: HealthStatus;
    detail: string;
  }[] = [];

  const prisma = getPrisma();
  let dbOk = false;
  let dbDetail = "DATABASE_URL not set";
  if (prisma) {
    try {
      await prisma.$queryRaw`SELECT 1`;
      const row = await prisma.cmsDocument.findUnique({ where: { id: "main" } });
      dbOk = true;
      dbDetail = row
        ? "Connected · CmsDocument present"
        : "Connected · awaiting first seed";
    } catch (e) {
      dbDetail = e instanceof Error ? e.message : "Connection failed";
    }
  }
  checks.push({
    key: "database",
    label: "Database",
    status: statusFrom(dbOk),
    detail: dbDetail,
  });

  const blobOk = Boolean(process.env.BLOB_READ_WRITE_TOKEN);
  checks.push({
    key: "blob",
    label: "Blob Storage",
    status: statusFrom(blobOk),
    detail: blobOk
      ? "BLOB_READ_WRITE_TOKEN configured"
      : "Token missing — uploads disabled",
  });

  const db = await readDatabase();
  const smtp = resolveSmtp(db.smtp);
  const smtpOk = Boolean(smtp.enabled && smtp.host && smtp.senderEmail);
  checks.push({
    key: "smtp",
    label: "SMTP",
    status: statusFrom(smtpOk, Boolean(smtp.host)),
    detail: smtpOk
      ? `${smtp.host}:${smtp.port} · ${smtp.connectionStatus}`
      : smtp.host
        ? "Host set but incomplete / disabled"
        : "Not configured",
  });

  const gaOk = Boolean(
    db.integrations.ga4.enabled && db.integrations.ga4.measurementId
  );
  checks.push({
    key: "ga4",
    label: "Google Analytics",
    status: statusFrom(gaOk),
    detail: gaOk ? db.integrations.ga4.measurementId : "Not enabled",
  });

  const gtmOk = Boolean(
    db.integrations.gtm.enabled && db.integrations.gtm.containerId
  );
  checks.push({
    key: "gtm",
    label: "Google Tag Manager",
    status: statusFrom(gtmOk),
    detail: gtmOk ? db.integrations.gtm.containerId : "Not enabled",
  });

  const scOk = Boolean(
    db.integrations.searchConsole.enabled &&
      (db.integrations.searchConsole.verificationToken ||
        db.integrations.searchConsole.verificationMetaTag)
  );
  checks.push({
    key: "searchConsole",
    label: "Search Console",
    status: statusFrom(scOk),
    detail: scOk ? "Verification configured" : "Not configured",
  });

  const waOk = Boolean(db.whatsapp.enabled && db.whatsapp.businessNumber);
  checks.push({
    key: "whatsapp",
    label: "WhatsApp",
    status: statusFrom(waOk),
    detail: waOk
      ? `+${db.whatsapp.countryCode} ${db.whatsapp.businessNumber}`
      : "Not enabled",
  });

  const sessionSecret = Boolean(
    process.env.ADMIN_SESSION_SECRET || process.env.JWT_SECRET
  );
  checks.push({
    key: "sessionSecret",
    label: "Session Secret",
    status: statusFrom(sessionSecret),
    detail: sessionSecret
      ? "ADMIN_SESSION_SECRET / JWT_SECRET set"
      : "Missing — set before production",
  });

  const mediaCount = db.media?.length || 0;
  const mediaBytes = (db.media || []).reduce((sum, m) => sum + (m.size || 0), 0);
  checks.push({
    key: "storage",
    label: "Storage Usage",
    status: "green",
    detail: `${mediaCount} assets · ${(mediaBytes / (1024 * 1024)).toFixed(1)} MB metadata`,
  });

  const lastBackup = (db.backups || [])[0];
  checks.push({
    key: "backup",
    label: "Last Backup",
    status: statusFrom(Boolean(lastBackup), db.settings.autoBackupEnabled),
    detail: lastBackup
      ? `${lastBackup.trigger} · ${lastBackup.createdAt}`
      : db.settings.autoBackupEnabled
        ? "Auto-backup enabled · no runs yet"
        : "No backups recorded",
  });

  const red = checks.filter((c) => c.status === "red").length;
  const yellow = checks.filter((c) => c.status === "yellow").length;
  const overall: HealthStatus =
    red > 0 ? "red" : yellow > 0 ? "yellow" : "green";

  return NextResponse.json({
    ok: true,
    overall,
    checks,
    meta: {
      serverTime: new Date().toISOString(),
      nodeVersion: process.version,
      nextVersion: "15.5.20",
      appVersion: "0.1.0",
      environment:
        process.env.VERCEL_ENV || process.env.NODE_ENV || "development",
      region: process.env.VERCEL_REGION || "local",
      cmsVersion: db.version,
      autoBackupEnabled: db.settings.autoBackupEnabled,
      autoBackupCron: db.settings.autoBackupCron,
    },
  });
}
