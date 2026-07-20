import { NextResponse } from "next/server";
import * as OTPAuth from "otpauth";
import {
  adminCookieOptions,
  ADMIN_COOKIE,
  createAdminToken,
  findUserByUsername,
  getEnvAdminFallback,
  hashAdminPassword,
  recordLogin,
  verifyUserPassword,
} from "@/cms/auth";
import { newId, updateDatabase } from "@/cms/store";

const attempts = new Map<string, { count: number; reset: number }>();

function rateLimit(ip: string) {
  const now = Date.now();
  const entry = attempts.get(ip);
  if (!entry || now > entry.reset) {
    attempts.set(ip, { count: 1, reset: now + 15 * 60_000 });
    return true;
  }
  if (entry.count >= 12) return false;
  entry.count += 1;
  return true;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const userAgent = request.headers.get("user-agent") || "";

  if (!rateLimit(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many login attempts. Try again later." },
      { status: 429 }
    );
  }

  let body: { username?: string; password?: string; otp?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const username = String(body.username || "").trim();
  const password = String(body.password || "");
  let user = await findUserByUsername(username);
  const env = getEnvAdminFallback();

  if (!user && username === env.username && password === env.password) {
    const passwordHash = await hashAdminPassword(password);
    const id = newId("user");
    await updateDatabase((d) => {
      d.users = [
        {
          id,
          username: env.username,
          name: "Super Admin",
          email: "admin@tridentenergy.com",
          role: "super_admin",
          passwordHash,
          active: true,
          twoFactorEnabled: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        ...d.users.filter((u) => u.username !== env.username),
      ];
    });
    user = await findUserByUsername(username);
  }

  if (!user || !(await verifyUserPassword(user, password))) {
    await recordLogin(username, user?.id || "", ip, userAgent, false);
    return NextResponse.json(
      { ok: false, error: "Invalid username or password." },
      { status: 401 }
    );
  }

  if (user.twoFactorEnabled && user.twoFactorSecret) {
    if (!body.otp) {
      return NextResponse.json(
        { ok: false, require2fa: true, error: "Enter your 2FA code." },
        { status: 401 }
      );
    }
    const totp = new OTPAuth.TOTP({
      secret: OTPAuth.Secret.fromBase32(user.twoFactorSecret),
      digits: 6,
      period: 30,
    });
    if (totp.validate({ token: String(body.otp), window: 1 }) === null) {
      await recordLogin(username, user.id, ip, userAgent, false);
      return NextResponse.json(
        { ok: false, require2fa: true, error: "Invalid 2FA code." },
        { status: 401 }
      );
    }
  }

  await recordLogin(username, user.id, ip, userAgent, true);

  const token = await createAdminToken({
    sub: user.username,
    userId: user.id,
    role: user.role,
    name: user.name,
  });

  const response = NextResponse.json({
    ok: true,
    user: { username: user.username, name: user.name, role: user.role },
  });
  response.cookies.set(ADMIN_COOKIE, token, adminCookieOptions());
  return response;
}
