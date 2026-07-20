import { NextResponse } from "next/server";
import * as OTPAuth from "otpauth";
import QRCode from "qrcode";
import { getAdminSession } from "@/cms/auth";
import { readDatabase, updateDatabase } from "@/cms/store";

export const runtime = "nodejs";

/** 2FA setup / verify / disable (authenticated). */
export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false }, { status: 401 });

  const body = await request.json().catch(() => ({}));
  const action = String(body.action || "setup");

  if (action === "setup") {
    const secret = new OTPAuth.Secret({ size: 20 });
    const totp = new OTPAuth.TOTP({
      issuer: "Trident Energy CMS",
      label: session.sub,
      algorithm: "SHA1",
      digits: 6,
      period: 30,
      secret,
    });
    const uri = totp.toString();
    const qrDataUrl = await QRCode.toDataURL(uri);

    await updateDatabase((db) => {
      db.users = db.users.map((u) =>
        u.id === session.userId
          ? {
              ...u,
              twoFactorSecret: secret.base32,
              twoFactorEnabled: false,
              updatedAt: new Date().toISOString(),
            }
          : u
      );
    });

    return NextResponse.json({
      ok: true,
      secret: secret.base32,
      uri,
      qrDataUrl,
    });
  }

  if (action === "verify") {
    const otp = String(body.otp || "").trim();
    const db = await readDatabase();
    const user = db.users.find((u) => u.id === session.userId);
    if (!user?.twoFactorSecret) {
      return NextResponse.json({ ok: false, error: "Run setup first" }, { status: 400 });
    }
    const totp = new OTPAuth.TOTP({
      secret: OTPAuth.Secret.fromBase32(user.twoFactorSecret),
      digits: 6,
      period: 30,
    });
    if (totp.validate({ token: otp, window: 1 }) === null) {
      return NextResponse.json({ ok: false, error: "Invalid code" }, { status: 400 });
    }
    await updateDatabase((current) => {
      current.users = current.users.map((u) =>
        u.id === session.userId
          ? { ...u, twoFactorEnabled: true, updatedAt: new Date().toISOString() }
          : u
      );
    });
    return NextResponse.json({ ok: true, enabled: true });
  }

  if (action === "disable") {
    await updateDatabase((current) => {
      current.users = current.users.map((u) =>
        u.id === session.userId
          ? {
              ...u,
              twoFactorEnabled: false,
              twoFactorSecret: undefined,
              updatedAt: new Date().toISOString(),
            }
          : u
      );
    });
    return NextResponse.json({ ok: true, enabled: false });
  }

  return NextResponse.json({ ok: false, error: "Unknown action" }, { status: 400 });
}
