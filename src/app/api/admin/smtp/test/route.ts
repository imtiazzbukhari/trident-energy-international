import { NextResponse } from "next/server";
import { getAdminSession } from "@/cms/auth";
import { can } from "@/cms/permissions";
import { sendSmtpMail, testSmtpConnection } from "@/cms/mail";
import { pushActivity, readDatabase, updateDatabase } from "@/cms/store";
import type { SmtpConfig } from "@/cms/types";

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false }, { status: 401 });
  if (!can(session.role, "settings.manage")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json().catch(() => ({}));
  const mode = String(body.mode || "verify");
  const db = await readDatabase();
  const smtp = {
    ...db.smtp,
    ...((body.smtp as Partial<SmtpConfig>) || {}),
  } as SmtpConfig;

  const now = new Date().toISOString();

  if (mode === "email") {
    const to = String(body.to || smtp.adminEmail || "").trim();
    if (!to) {
      return NextResponse.json(
        { ok: false, error: "Recipient email required" },
        { status: 400 }
      );
    }
    const result = await sendSmtpMail(smtp, {
      to,
      subject: "Trident CMS SMTP test",
      text: "This is a test email from Trident Energy CMS SMTP settings.",
    });
    await updateDatabase((current) => {
      current.smtp = {
        ...current.smtp,
        ...smtp,
        connectionStatus: result.ok ? "connected" : "error",
        lastTestedAt: now,
        lastError: result.ok ? "" : result.error,
        updatedAt: now,
      };
      current.settings.smtpHost = current.smtp.host;
      current.settings.smtpPort = current.smtp.port;
      current.settings.smtpUser = current.smtp.username;
      current.settings.smtpPass = current.smtp.password;
      current.settings.smtpFrom = current.smtp.senderEmail;
      current.settings.notifyEmail = current.smtp.adminEmail;
    });
    await pushActivity(session.name, "tested", "SMTP test email");
    return NextResponse.json(result);
  }

  const result = await testSmtpConnection(smtp);
  await updateDatabase((current) => {
    current.smtp = {
      ...current.smtp,
      ...smtp,
      connectionStatus: result.ok ? "connected" : "error",
      lastTestedAt: now,
      lastError: result.ok ? "" : result.error,
      updatedAt: now,
    };
  });
  await pushActivity(session.name, "tested", "SMTP connection");
  return NextResponse.json(result);
}
