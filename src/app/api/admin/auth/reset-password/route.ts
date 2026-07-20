import { NextResponse } from "next/server";
import { hashAdminPassword, validatePasswordStrength } from "@/cms/auth";
import { readDatabase, updateDatabase } from "@/cms/store";

export const runtime = "nodejs";

/** Complete password reset with token (public). */
export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const token = String(body.token || "").trim();
  const password = String(body.password || "");
  const strength = validatePasswordStrength(password);
  if (strength) {
    return NextResponse.json({ ok: false, error: strength }, { status: 400 });
  }
  if (!token) {
    return NextResponse.json({ ok: false, error: "Token required" }, { status: 400 });
  }

  const db = await readDatabase();
  const reset = db.passwordResets.find((r) => r.token === token);
  if (!reset || new Date(reset.expiresAt).getTime() < Date.now()) {
    return NextResponse.json({ ok: false, error: "Invalid or expired token" }, { status: 400 });
  }

  const passwordHash = await hashAdminPassword(password);
  await updateDatabase((current) => {
    current.users = current.users.map((u) =>
      u.id === reset.userId
        ? { ...u, passwordHash, updatedAt: new Date().toISOString() }
        : u
    );
    current.passwordResets = current.passwordResets.filter((r) => r.token !== token);
  });

  return NextResponse.json({ ok: true });
}
