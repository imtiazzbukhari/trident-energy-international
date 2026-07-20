import { NextResponse } from "next/server";
import { getAdminSession } from "@/cms/auth";
import { can } from "@/cms/permissions";
import {
  isCollectionKey,
  pushActivity,
  pushNotification,
  pushRevision,
  slugify,
  updateDatabase,
} from "@/cms/store";

type Params = { params: Promise<{ key: string; id: string }> };
type LooseItem = { id: string; [key: string]: unknown };

export async function PUT(request: Request, { params }: Params) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false }, { status: 401 });
  if (!can(session.role, "content.write")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const { key, id } = await params;
  if (!isCollectionKey(key)) {
    return NextResponse.json({ ok: false, error: "Unknown collection" }, { status: 404 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  let updated: unknown = null;
  const db = await updateDatabase((current) => {
    const list = [...(current[key] as unknown as LooseItem[])];
    const index = list.findIndex((item) => item.id === id);
    if (index < 0) return current;

    const prev = list[index];
    const title = String(body.title ?? prev.title ?? "");
    const slug = slugify(String(body.slug ?? prev.slug ?? title));
    const next = {
      ...prev,
      ...body,
      id,
      title,
      slug,
      updatedBy: session.name,
      updatedAt: new Date().toISOString(),
    };
    list[index] = next;
    updated = next;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (current as any)[key] = list;
    return current;
  });

  if (!updated) {
    return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });
  }

  await pushRevision(key, id, updated, session.name, "Updated");
  await pushActivity(session.name, "updated", `${key}/${id}`);
  await pushNotification("success", "Content saved", "Changes stored successfully");

  return NextResponse.json({ ok: true, data: updated, all: db[key] });
}

export async function DELETE(_request: Request, { params }: Params) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false }, { status: 401 });
  if (!can(session.role, "content.write")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const { key, id } = await params;
  if (!isCollectionKey(key)) {
    return NextResponse.json({ ok: false, error: "Unknown collection" }, { status: 404 });
  }

  let removed = false;
  const db = await updateDatabase((current) => {
    const list = current[key] as unknown as LooseItem[];
    const next = list.filter((item) => item.id !== id);
    removed = next.length !== list.length;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (current as any)[key] = next;
    return current;
  });

  if (!removed) {
    return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });
  }

  await pushActivity(session.name, "deleted", `${key}/${id}`);
  return NextResponse.json({ ok: true, all: db[key] });
}
