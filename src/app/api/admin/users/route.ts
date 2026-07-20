import { NextResponse } from "next/server";
import { getAdminSession, hashAdminPassword, validatePasswordStrength } from "@/cms/auth";
import { can } from "@/cms/permissions";
import { newId, pushActivity, readDatabase, updateDatabase } from "@/cms/store";
import type { CmsRole } from "@/cms/types";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false }, { status: 401 });
  if (!can(session.role, "users.manage")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  const db = await readDatabase();
  return NextResponse.json({
    ok: true,
    data: db.users.map((u) => ({
      id: u.id,
      username: u.username,
      name: u.name,
      email: u.email,
      role: u.role,
      active: u.active,
      twoFactorEnabled: u.twoFactorEnabled,
      lastLoginAt: u.lastLoginAt,
      createdAt: u.createdAt,
      updatedAt: u.updatedAt,
    })),
    loginHistory: db.loginHistory.slice(0, 50),
  });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false }, { status: 401 });
  if (!can(session.role, "users.manage")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const username = String(body.username || "").trim();
  const password = String(body.password || "");
  const role = String(body.role || "editor") as CmsRole;
  const strength = validatePasswordStrength(password);
  if (!username || strength) {
    return NextResponse.json(
      { ok: false, error: strength || "Username required" },
      { status: 400 }
    );
  }

  const passwordHash = await hashAdminPassword(password);
  const ts = new Date().toISOString();
  const user = {
    id: newId("user"),
    username,
    name: String(body.name || username),
    email: String(body.email || ""),
    role,
    passwordHash,
    active: true,
    twoFactorEnabled: false,
    createdAt: ts,
    updatedAt: ts,
  };

  const db = await updateDatabase((current) => {
    if (current.users.some((u) => u.username === username)) {
      throw new Error("Username already exists");
    }
    current.users = [...current.users, user];
  }).catch((e) => {
    throw e;
  });

  await pushActivity(session.name, "created", `user ${username}`);
  return NextResponse.json({
    ok: true,
    data: db.users.map((u) => ({
      id: u.id,
      username: u.username,
      name: u.name,
      email: u.email,
      role: u.role,
      active: u.active,
      twoFactorEnabled: u.twoFactorEnabled,
      lastLoginAt: u.lastLoginAt,
      createdAt: u.createdAt,
      updatedAt: u.updatedAt,
    })),
  });
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false }, { status: 401 });
  if (!can(session.role, "users.manage") && !can(session.role, "settings.manage")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const id = String(body.id || session.userId);
  let passwordHash: string | undefined;
  if (body.password) {
    const strength = validatePasswordStrength(String(body.password));
    if (strength) {
      return NextResponse.json({ ok: false, error: strength }, { status: 400 });
    }
    passwordHash = await hashAdminPassword(String(body.password));
  }

  const db = await updateDatabase((current) => {
    current.users = current.users.map((u) => {
      if (u.id !== id) return u;
      return {
        ...u,
        name: body.name !== undefined ? String(body.name) : u.name,
        email: body.email !== undefined ? String(body.email) : u.email,
        role:
          can(session.role, "users.manage") && body.role
            ? (body.role as CmsRole)
            : u.role,
        active: body.active !== undefined ? Boolean(body.active) : u.active,
        passwordHash: passwordHash || u.passwordHash,
        twoFactorEnabled:
          body.twoFactorEnabled !== undefined
            ? Boolean(body.twoFactorEnabled)
            : u.twoFactorEnabled,
        twoFactorSecret:
          body.twoFactorSecret !== undefined
            ? String(body.twoFactorSecret)
            : u.twoFactorSecret,
        updatedAt: new Date().toISOString(),
      };
    });
  });

  return NextResponse.json({
    ok: true,
    data: db.users.map((u) => ({
      id: u.id,
      username: u.username,
      name: u.name,
      email: u.email,
      role: u.role,
      active: u.active,
      twoFactorEnabled: u.twoFactorEnabled,
      lastLoginAt: u.lastLoginAt,
      createdAt: u.createdAt,
      updatedAt: u.updatedAt,
    })),
  });
}
