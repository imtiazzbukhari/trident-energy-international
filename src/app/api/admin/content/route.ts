import { NextResponse } from "next/server";
import { getAdminSession } from "@/cms/auth";
import { readDatabase, updateDatabase } from "@/cms/store";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const db = await readDatabase();
  return NextResponse.json({ ok: true, data: db });
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  let body: { data?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.data || typeof body.data !== "object") {
    return NextResponse.json({ ok: false, error: "Missing data" }, { status: 400 });
  }

  const db = await updateDatabase(() => body.data as never);
  return NextResponse.json({ ok: true, data: db });
}
