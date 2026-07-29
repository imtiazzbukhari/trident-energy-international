import { NextResponse } from "next/server";
import { getAdminSession } from "@/cms/auth";
import { updateDatabase } from "@/cms/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Persist the public Website PDF URL after a successful Blob upload. */
export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let body: { url?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const url = String(body.url || "").trim();
  if (!/^https:\/\//i.test(url)) {
    return NextResponse.json({ ok: false, error: "Invalid URL" }, { status: 400 });
  }

  await updateDatabase((db) => {
    db.settings.websitePdfUrl = url;
    db.settings.updatedAt = new Date().toISOString();
  });

  return NextResponse.json({ ok: true, url });
}
