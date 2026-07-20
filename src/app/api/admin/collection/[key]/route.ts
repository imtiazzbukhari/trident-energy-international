import { NextResponse } from "next/server";
import { getAdminSession } from "@/cms/auth";
import { can } from "@/cms/permissions";
import {
  isCollectionKey,
  newId,
  pushActivity,
  pushNotification,
  pushRevision,
  readDatabase,
  slugify,
  updateDatabase,
} from "@/cms/store";
import { emptySeo } from "@/cms/types";

type Params = { params: Promise<{ key: string }> };

export async function GET(_request: Request, { params }: Params) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false }, { status: 401 });

  const { key } = await params;
  if (!isCollectionKey(key)) {
    return NextResponse.json({ ok: false, error: "Unknown collection" }, { status: 404 });
  }

  const db = await readDatabase();
  return NextResponse.json({ ok: true, data: db[key] });
}

export async function POST(request: Request, { params }: Params) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false }, { status: 401 });
  if (!can(session.role, "content.write")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const { key } = await params;
  if (!isCollectionKey(key)) {
    return NextResponse.json({ ok: false, error: "Unknown collection" }, { status: 404 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const title = String(body.title || "").trim();
  if (!title) {
    return NextResponse.json({ ok: false, error: "Title is required" }, { status: 400 });
  }

  const ts = new Date().toISOString();
  const slug = slugify(String(body.slug || title));
  const seo = emptySeo();
  const item = {
    ...seo,
    ...body,
    id: newId(key.slice(0, 4)),
    title,
    slug,
    description: String(body.description || ""),
    body: String(body.body || ""),
    image: String(body.image || ""),
    href: String(body.href || `/${key}/${slug}`),
    status:
      body.status === "draft" || body.status === "archived"
        ? body.status
        : can(session.role, "content.publish")
          ? "published"
          : "draft",
    publishAt: body.publishAt ? String(body.publishAt) : "",
    unpublishAt: body.unpublishAt ? String(body.unpublishAt) : "",
    metaTitle: String(body.metaTitle || title),
    metaDescription: String(body.metaDescription || body.description || ""),
    updatedBy: session.name,
    createdAt: ts,
    updatedAt: ts,
    ...extraFields(key, body),
  };

  const db = await updateDatabase((current) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (current as any)[key] = [...current[key], item];
  });

  await pushRevision(key, item.id, item, session.name, "Created");
  await pushActivity(session.name, "created", `${key}/${item.slug}`);
  await pushNotification("success", "Published save", `${title} saved`);

  return NextResponse.json({ ok: true, data: item, all: db[key] }, { status: 201 });
}

function extraFields(key: string, body: Record<string, unknown>) {
  if (key === "careers") {
    return {
      location: String(body.location || ""),
      department: String(body.department || ""),
      type: String(body.type || "Full-time"),
      applyUrl: String(body.applyUrl || "/contact"),
    };
  }
  if (key === "projects") {
    return {
      client: String(body.client || ""),
      location: String(body.location || ""),
      year: String(body.year || ""),
      outcome: String(body.outcome || ""),
    };
  }
  if (key === "partners") {
    return {
      website: String(body.website || ""),
      logo: String(body.logo || body.image || ""),
    };
  }
  if (key === "resources") {
    return {
      category: String(body.category || "Document"),
      fileUrl: String(body.fileUrl || ""),
      fileType: String(body.fileType || "pdf"),
    };
  }
  return {};
}
