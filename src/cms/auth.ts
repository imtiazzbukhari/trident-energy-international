import { SignJWT, jwtVerify } from "jose";
import { compare, hash } from "bcryptjs";
import { cookies } from "next/headers";
import { ADMIN_COOKIE } from "@/cms/constants";
import { readDatabase, updateDatabase, newId } from "@/cms/store";
import type { CmsRole, CmsUser } from "@/cms/types";

export { ADMIN_COOKIE };

export type AdminSession = {
  sub: string;
  userId: string;
  role: CmsRole;
  name: string;
};

function secretKey() {
  const secret =
    process.env.ADMIN_SESSION_SECRET ||
    process.env.JWT_SECRET ||
    process.env.NEXTAUTH_SECRET ||
    (process.env.NODE_ENV === "production"
      ? ""
      : "trident-dev-admin-secret-change-me");
  if (!secret) {
    throw new Error(
      "ADMIN_SESSION_SECRET (or JWT_SECRET) must be set in production."
    );
  }
  return new TextEncoder().encode(secret);
}

function sessionTtl() {
  return process.env.ADMIN_SESSION_TTL || "8h";
}

export async function findUserByUsername(username: string) {
  const db = await readDatabase();
  return db.users.find((u) => u.username === username && u.active) || null;
}

export async function verifyUserPassword(user: CmsUser, password: string) {
  return compare(password, user.passwordHash);
}

export async function hashAdminPassword(password: string) {
  return hash(password, 12);
}

export function validatePasswordStrength(password: string) {
  if (password.length < 10) return "Password must be at least 10 characters.";
  if (!/[A-Z]/.test(password)) return "Include an uppercase letter.";
  if (!/[a-z]/.test(password)) return "Include a lowercase letter.";
  if (!/[0-9]/.test(password)) return "Include a number.";
  if (!/[^A-Za-z0-9]/.test(password)) return "Include a special character.";
  return null;
}

export async function createAdminToken(session: AdminSession) {
  return new SignJWT({
    role: session.role,
    name: session.name,
    userId: session.userId,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(session.sub)
    .setIssuedAt()
    .setExpirationTime(sessionTtl())
    .sign(secretKey());
}

export async function verifyAdminToken(token: string): Promise<AdminSession | null> {
  try {
    const { payload } = await jwtVerify(token, secretKey());
    const role = payload.role as CmsRole;
    if (!role || typeof payload.sub !== "string") return null;
    return {
      sub: payload.sub,
      userId: typeof payload.userId === "string" ? payload.userId : payload.sub,
      role,
      name: typeof payload.name === "string" ? payload.name : "Admin",
    };
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const jar = await cookies();
  const token = jar.get(ADMIN_COOKIE)?.value;
  if (!token) return null;
  return verifyAdminToken(token);
}

export function adminCookieOptions(maxAgeSeconds = 60 * 60 * 8) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: maxAgeSeconds,
  };
}

export async function recordLogin(
  username: string,
  userId: string,
  ip: string,
  userAgent: string,
  success: boolean
) {
  await updateDatabase((db) => {
    db.loginHistory = [
      {
        id: newId("login"),
        userId,
        username,
        ip,
        userAgent,
        success,
        createdAt: new Date().toISOString(),
      },
      ...db.loginHistory,
    ].slice(0, 300);
    if (success) {
      db.users = db.users.map((u) =>
        u.id === userId ? { ...u, lastLoginAt: new Date().toISOString() } : u
      );
    }
  });
}

/** Credentials used to bootstrap the first super_admin. Plain text from env. */
export function getEnvAdminFallback() {
  return {
    username: (process.env.ADMIN_USERNAME || "admin").trim(),
    password: process.env.ADMIN_PASSWORD || "TridentAdmin2026!",
    /** True when ADMIN_PASSWORD was explicitly set in the environment. */
    passwordFromEnv: Boolean(process.env.ADMIN_PASSWORD),
  };
}

/**
 * Create or update the bootstrap admin so Vercel env credentials always work.
 * Call only after verifying the submitted password equals ADMIN_PASSWORD (or default).
 * Returns the user object directly (does not re-read the request-scoped DB cache).
 */
export async function upsertBootstrapAdmin(plainPassword: string): Promise<CmsUser> {
  const { username } = getEnvAdminFallback();
  const passwordHash = await hashAdminPassword(plainPassword);
  const now = new Date().toISOString();

  let result: CmsUser | null = null;

  await updateDatabase((d) => {
    const existing = d.users.find((u) => u.username === username);
    if (existing) {
      const updated: CmsUser = {
        ...existing,
        passwordHash,
        active: true,
        role: existing.role === "viewer" ? "super_admin" : existing.role,
        updatedAt: now,
      };
      d.users = d.users.map((u) => (u.username === username ? updated : u));
      result = updated;
    } else {
      const created: CmsUser = {
        id: newId("user"),
        username,
        name: "Super Admin",
        email: "admin@tridentenergy.com",
        role: "super_admin",
        passwordHash,
        active: true,
        twoFactorEnabled: false,
        createdAt: now,
        updatedAt: now,
      };
      d.users = [created, ...d.users];
      result = created;
    }
  });

  if (!result) {
    throw new Error("Failed to upsert bootstrap admin");
  }
  return result;
}
