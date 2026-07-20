import { NextResponse } from "next/server";
import { getAdminSession } from "@/cms/auth";
import { can } from "@/cms/permissions";
import { sendSmtpMail } from "@/cms/mail";
import { pushActivity, readDatabase, updateDatabase } from "@/cms/store";

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false }, { status: 401 });
  if (!can(session.role, "forms.manage") && !can(session.role, "content.read")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const db = await readDatabase();
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").toLowerCase();
  const status = searchParams.get("status");
  let data = db.formSubmissions;
  if (status) data = data.filter((f) => f.status === status);
  if (q) {
    data = data.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.email.toLowerCase().includes(q) ||
        f.subject.toLowerCase().includes(q) ||
        f.message.toLowerCase().includes(q) ||
        f.ip.toLowerCase().includes(q) ||
        (f.browser || "").toLowerCase().includes(q)
    );
  }
  return NextResponse.json({ ok: true, data });
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false }, { status: 401 });
  if (!can(session.role, "forms.manage")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const id = String(body.id || "");
  const sendReply = Boolean(body.sendReply);
  const replyNote = body.replyNote != null ? String(body.replyNote) : undefined;
  const db = await readDatabase();
  const submission = db.formSubmissions.find((f) => f.id === id);

  if (sendReply && replyNote && submission) {
    if (db.smtp?.enabled && db.smtp.host) {
      await sendSmtpMail(db.smtp, {
        to: submission.email,
        subject: `Re: ${submission.subject || "Your inquiry"} - Trident Energy`,
        text: replyNote,
        replyTo: db.smtp.replyToEmail || db.smtp.adminEmail,
      });
    }
  }

  const updated = await updateDatabase((current) => {
    current.formSubmissions = current.formSubmissions.map((f) =>
      f.id === id
        ? {
            ...f,
            status: body.status || (sendReply ? "replied" : f.status),
            replyNote: replyNote ?? f.replyNote,
            repliedAt:
              body.status === "replied" || sendReply
                ? new Date().toISOString()
                : f.repliedAt,
          }
        : f
    );
  });
  await pushActivity(session.name, sendReply ? "replied" : "updated", `form ${id}`);
  return NextResponse.json({ ok: true, data: updated.formSubmissions });
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false }, { status: 401 });
  if (!can(session.role, "forms.manage")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  const id = new URL(request.url).searchParams.get("id");
  const db = await updateDatabase((current) => {
    current.formSubmissions = current.formSubmissions.filter((f) => f.id !== id);
  });
  await pushActivity(session.name, "deleted", `form ${id}`);
  return NextResponse.json({ ok: true, data: db.formSubmissions });
}
