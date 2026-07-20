import { NextResponse } from "next/server";
import {
  isHoneypotFilled,
  sanitizeEmail,
  sanitizeText,
} from "@/lib/sanitize";
import {
  adminInquiryEmail,
  parseBrowser,
  sendSmtpMail,
  visitorConfirmationEmail,
} from "@/cms/mail";

export const runtime = "nodejs";

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "image/png",
  "image/jpeg",
]);

const hits = new Map<string, { count: number; reset: number }>();

function rateLimit(ip: string, limit = 8, windowMs = 60_000) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now > entry.reset) {
    hits.set(ip, { count: 1, reset: now + windowMs });
    return true;
  }
  if (entry.count >= limit) return false;
  entry.count += 1;
  return true;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  const userAgent = request.headers.get("user-agent") || "";
  const browser = parseBrowser(userAgent);

  if (!rateLimit(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests" },
      { status: 429 }
    );
  }

  const csrf = request.headers.get("x-trident-csrf");
  if (csrf !== "1") {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 403 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid form" }, { status: 400 });
  }

  if (isHoneypotFilled(form.get("website"))) {
    return NextResponse.json({ ok: true });
  }

  const name = sanitizeText(form.get("name"), 120);
  const email = sanitizeEmail(form.get("email"));
  const company = sanitizeText(form.get("company"), 160);
  const phone = sanitizeText(form.get("phone"), 40);
  const subject = sanitizeText(form.get("subject"), 200);
  const message = sanitizeText(form.get("message"), 4000);

  if (!name || !email || message.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Validation failed" },
      { status: 400 }
    );
  }

  const attachment = form.get("attachment");
  let fileMeta: { name: string; type: string; size: number } | null = null;

  if (attachment instanceof File && attachment.size > 0) {
    if (attachment.size > MAX_FILE_BYTES) {
      return NextResponse.json(
        { ok: false, error: "File too large" },
        { status: 400 }
      );
    }
    if (attachment.type && !ALLOWED_TYPES.has(attachment.type)) {
      return NextResponse.json(
        { ok: false, error: "Unsupported file type" },
        { status: 400 }
      );
    }
    fileMeta = {
      name: sanitizeText(attachment.name, 180),
      type: attachment.type,
      size: attachment.size,
    };
  }

  const payload = {
    name,
    email,
    company,
    phone,
    subject,
    message,
    attachment: fileMeta,
    receivedAt: new Date().toISOString(),
    ip,
    browser,
    userAgent,
  };

  try {
    const { newId, pushNotification, readDatabase, updateDatabase } =
      await import("@/cms/store");
    const { resolveSmtp } = await import("@/cms/env-overrides");
    const db = await readDatabase();
    const smtp = resolveSmtp(db.smtp);

    const captcha = db.integrations?.recaptcha;
    if (captcha?.enabled && captcha.secretKey) {
      const token = String(form.get("recaptchaToken") || "");
      if (!token) {
        return NextResponse.json(
          { ok: false, error: "Captcha required" },
          { status: 400 }
        );
      }
      const verifyRes = await fetch(
        "https://www.google.com/recaptcha/api/siteverify",
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            secret: captcha.secretKey,
            response: token,
            remoteip: ip,
          }),
        }
      );
      const verifyJson = (await verifyRes.json()) as {
        success?: boolean;
        score?: number;
      };
      if (!verifyJson.success || (typeof verifyJson.score === "number" && verifyJson.score < 0.3)) {
        return NextResponse.json(
          { ok: false, error: "Captcha failed" },
          { status: 400 }
        );
      }
    }

    const spam =
      /viagra|casino|crypto pump|seo backlink/i.test(`${subject} ${message}`) ||
      message.split("http").length > 4;

    let emailStatus: "pending" | "sent" | "failed" | "skipped" = "skipped";

    if (!spam && smtp.enabled && smtp.host) {
      const adminMail = adminInquiryEmail({
        name,
        email,
        company,
        phone,
        subject,
        message,
        ip,
        browser,
      });
      const adminTo =
        smtp.adminEmail ||
        process.env.CONTACT_EMAIL ||
        db.settings.notifyEmail ||
        db.contact.email;
      const adminResult = adminTo
        ? await sendSmtpMail(smtp, {
            ...adminMail,
            to: adminTo,
            replyTo: email,
          })
        : { ok: false as const, error: "No admin email" };

      const confirm = visitorConfirmationEmail({ name, subject });
      const visitorResult = await sendSmtpMail(smtp, {
        ...confirm,
        to: email,
      });

      emailStatus =
        adminResult.ok && visitorResult.ok
          ? "sent"
          : adminResult.ok || visitorResult.ok
            ? "sent"
            : "failed";
    }

    await updateDatabase((current) => {
      current.formSubmissions = [
        {
          id: newId("form"),
          name,
          email,
          company,
          phone,
          subject,
          message,
          attachmentName: fileMeta?.name,
          status: spam ? ("spam" as const) : ("new" as const),
          ip,
          userAgent,
          browser,
          emailStatus,
          createdAt: new Date().toISOString(),
        },
        ...current.formSubmissions,
      ].slice(0, 2000);
    });

    await pushNotification(
      spam ? "warning" : "info",
      spam ? "Spam filtered" : "New contact form",
      `${name}: ${subject || "Inquiry"}`
    );

    const webhook = db.settings.webhookUrl || process.env.CONTACT_WEBHOOK_URL;
    if (webhook) {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).catch(() => undefined);
    }
  } catch (error) {
    console.error("[contact]", error);
  }

  return NextResponse.json({ ok: true });
}
