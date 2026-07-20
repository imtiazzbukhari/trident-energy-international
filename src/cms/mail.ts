import nodemailer from "nodemailer";
import type { SmtpConfig } from "./types";

export function parseBrowser(userAgent: string): string {
  const ua = userAgent || "";
  if (/Edg\//i.test(ua)) return "Edge";
  if (/Chrome\//i.test(ua) && !/Edg\//i.test(ua)) return "Chrome";
  if (/Firefox\//i.test(ua)) return "Firefox";
  if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) return "Safari";
  if (/MSIE|Trident/i.test(ua)) return "Internet Explorer";
  return ua ? "Other" : "Unknown";
}

function transportOptions(smtp: SmtpConfig) {
  const port = Number(smtp.port || 587);
  const secure =
    smtp.encryption === "ssl" || port === 465;
  return {
    host: smtp.host,
    port,
    secure,
    requireTLS: smtp.encryption === "tls" && !secure,
    auth:
      smtp.username || smtp.password
        ? { user: smtp.username, pass: smtp.password }
        : undefined,
  };
}

export async function sendSmtpMail(
  smtp: SmtpConfig,
  options: {
    to: string;
    subject: string;
    text: string;
    html?: string;
    replyTo?: string;
  }
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!smtp.host || !smtp.senderEmail) {
    return { ok: false, error: "SMTP host and sender email are required" };
  }

  try {
    const transporter = nodemailer.createTransport(transportOptions(smtp));
    await transporter.sendMail({
      from: `"${smtp.senderName || "Trident Energy"}" <${smtp.senderEmail}>`,
      to: options.to,
      replyTo: options.replyTo || smtp.replyToEmail || smtp.senderEmail,
      subject: options.subject,
      text: options.text,
      html: options.html || undefined,
    });
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "SMTP send failed",
    };
  }
}

export async function testSmtpConnection(
  smtp: SmtpConfig
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!smtp.host) return { ok: false, error: "SMTP host is required" };
  try {
    const transporter = nodemailer.createTransport(transportOptions(smtp));
    await transporter.verify();
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "SMTP connection failed",
    };
  }
}

export function adminInquiryEmail(payload: {
  name: string;
  email: string;
  company: string;
  phone: string;
  subject: string;
  message: string;
  ip: string;
  browser: string;
}) {
  const subject = `[Trident Contact] ${payload.subject || "Website inquiry"} - ${payload.name}`;
  const text = [
    "New contact form submission",
    "",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Company: ${payload.company || "-"}`,
    `Phone: ${payload.phone || "-"}`,
    `Subject: ${payload.subject || "-"}`,
    `IP: ${payload.ip}`,
    `Browser: ${payload.browser}`,
    "",
    payload.message,
  ].join("\n");

  return { subject, text };
}

export function visitorConfirmationEmail(payload: {
  name: string;
  subject: string;
}) {
  const subject = "We received your inquiry - Trident Energy International";
  const text = [
    `Dear ${payload.name},`,
    "",
    "Thank you for contacting Trident Energy International.",
    "We have received your inquiry and our team will respond shortly.",
    "",
    `Subject: ${payload.subject || "General inquiry"}`,
    "",
    "Best regards,",
    "Trident Energy International",
  ].join("\n");
  return { subject, text };
}
