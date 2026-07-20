import { NextResponse } from "next/server";
import * as OTPAuth from "otpauth";
import {
  adminCookieOptions,
  ADMIN_COOKIE,
  createAdminToken,
  findUserByUsername,
  getEnvAdminFallback,
  recordLogin,
  upsertBootstrapAdmin,
  verifyUserPassword,
} from "@/cms/auth";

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
  const env = getEnvAdminFallback();

  let user = await findUserByUsername(username);

  /*
   * Bootstrap / reconcile:
   * - createDefaultDatabase() used to seed username "admin" with a HARDCODED
   *   password hash (TridentAdmin2026!), ignoring ADMIN_PASSWORD on Vercel.
   * - Env bootstrap previously ran only when NO user existed, so once the
   *   default user was seeded, ADMIN_PASSWORD was never applied.
   * - If the submitted credentials match ADMIN_USERNAME + ADMIN_PASSWORD,
   *   create the user or reset that user's password hash to the env password.
   */
  const isEnvBootstrapLogin =
    username === env.username && password === env.password;

  if (isEnvBootstrapLogin) {
    const passwordOk = user ? await verifyUserPassword(user, password) : false;
    if (!user || !passwordOk) {
      // Returns the updated user object directly — do not re-read request cache.
      user = await upsertBootstrapAdmin(password);
    }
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
