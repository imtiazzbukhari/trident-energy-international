import { NextResponse } from "next/server";
import { getAdminSession } from "@/cms/auth";
import { readDatabase } from "@/cms/store";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const db = await readDatabase();
  const user = db.users.find((u) => u.id === session.userId);
  return NextResponse.json({
    ok: true,
    user: {
      username: session.sub,
      name: session.name,
      role: session.role,
      userId: session.userId,
      email: user?.email || "",
      twoFactorEnabled: Boolean(user?.twoFactorEnabled),
    },
  });
}
