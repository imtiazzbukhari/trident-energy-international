import { NextResponse } from "next/server";
import { getAdminSession } from "@/cms/auth";
import { can } from "@/cms/permissions";
import { pushActivity, pushNotification, readDatabase, updateDatabase } from "@/cms/store";
import type { HomepageSection } from "@/cms/types";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false }, { status: 401 });
  const db = await readDatabase();
  return NextResponse.json({ ok: true, data: db.homepage });
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false }, { status: 401 });
  if (!can(session.role, "content.write")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const sections = body.data as HomepageSection[];
  if (!Array.isArray(sections)) {
    return NextResponse.json({ ok: false, error: "Invalid data" }, { status: 400 });
  }

  const db = await updateDatabase((current) => {
    current.homepage = sections;
  });

  await pushActivity(session.name, "updated", "homepage layout");
  await pushNotification("success", "Homepage saved", "Section order updated");

  return NextResponse.json({ ok: true, data: db.homepage });
}
