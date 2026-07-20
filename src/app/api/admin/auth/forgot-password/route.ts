import { NextResponse } from "next/server";
import { readDatabase, updateDatabase } from "@/cms/store";
import { resolveSmtp } from "@/cms/env-overrides";
import { sendSmtpMail } from "@/cms/mail";

export const runtime = "nodejs";

/** Request password reset email (public). */
export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const email = String(body.email || "").trim().toLowerCase();
  if (!email) {
    return NextResponse.json({ ok: false, error: "Email required" }, { status: 400 });
  }

  const db = await readDatabase();
  const user = db.users.find((u) => u.email.toLowerCase() === email && u.active);
  if (!user) {
    return NextResponse.json({ ok: true });
  }

  const token = crypto.randomUUID().replace(/-/g, "");
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000).toISOString();

  await updateDatabase((current) => {
    current.passwordResets = [
      { token, userId: user.id, expiresAt },
      ...current.passwordResets.filter((r) => r.userId !== user.id),
    ].slice(0, 100);
  });

  const smtp = resolveSmtp(db.smtp);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const resetUrl = `${siteUrl}/admin/reset-password?token=${token}`;

  if (smtp.enabled && smtp.host) {
    await sendSmtpMail(smtp, {
      to: user.email,
      subject: "Reset your Trident CMS password",
      text: `Reset your password: ${resetUrl}\n\nThis link expires in 1 hour.`,
      html: `<p>Reset your password:</p><p><a href="${resetUrl}">${resetUrl}</a></p><p>This link expires in 1 hour.</p>`,
    });
  }

  return NextResponse.json({ ok: true, emailed: Boolean(smtp.enabled && smtp.host) });
}
