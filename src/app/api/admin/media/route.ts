import { NextResponse } from "next/server";
import { del, put } from "@vercel/blob";
import sharp from "sharp";
import { getAdminSession } from "@/cms/auth";
import {
  newId,
  pushActivity,
  pushNotification,
  readDatabase,
  updateDatabase,
} from "@/cms/store";
import type { MediaAsset } from "@/cms/types";

export const runtime = "nodejs";

const MAX_BYTES = 20 * 1024 * 1024;
const ALLOWED = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/svg+xml",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "video/mp4",
]);

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false }, { status: 401 });
  const db = await readDatabase();
  const { searchParams } = new URL(request.url);
  const folder = searchParams.get("folder");
  const q = (searchParams.get("q") || "").toLowerCase();
  let data = db.media;
  if (folder) data = data.filter((m) => m.folder === folder);
  if (q) {
    data = data.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.alt.toLowerCase().includes(q) ||
        m.caption.toLowerCase().includes(q)
    );
  }
  return NextResponse.json({
    ok: true,
    data,
    folders: db.mediaFolders,
  });
}

async function saveOne(
  file: File,
  alt: string,
  folder: string,
  caption: string
): Promise<MediaAsset> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    throw new Error(
      "BLOB_READ_WRITE_TOKEN is required for media uploads. Create a Vercel Blob store and add the token."
    );
  }
  if (file.size > MAX_BYTES) throw new Error("File too large (max 20MB)");
  if (file.type && !ALLOWED.has(file.type)) throw new Error("Unsupported file type");

  const ext = guessExt(file.type) || extFromName(file.name) || "";
  const safeBase = file.name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 40);
  const filename = `uploads/${Date.now()}-${safeBase || "file"}${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const blob = await put(filename, buffer, {
    access: "public",
    contentType: file.type || "application/octet-stream",
    token: process.env.BLOB_READ_WRITE_TOKEN,
  });

  let optimizedUrl: string | undefined;
  let width: number | undefined;
  let height: number | undefined;

  if (file.type.startsWith("image/") && file.type !== "image/svg+xml") {
    try {
      const image = sharp(buffer).rotate();
      const meta = await image.metadata();
      width = meta.width;
      height = meta.height;
      const webpBuffer = await image.webp({ quality: 82 }).toBuffer();
      const webpName = filename.replace(ext, "") + ".webp";
      const optimized = await put(webpName, webpBuffer, {
        access: "public",
        contentType: "image/webp",
        token: process.env.BLOB_READ_WRITE_TOKEN,
      });
      optimizedUrl = optimized.url;
    } catch {
      /* keep original */
    }
  }

  const ts = new Date().toISOString();
  return {
    id: newId("media"),
    name: file.name,
    url: blob.url,
    mimeType: file.type || "application/octet-stream",
    size: file.size,
    alt: alt || file.name,
    caption,
    folder: folder || "general",
    width,
    height,
    optimizedUrl,
    createdAt: ts,
    updatedAt: ts,
  };
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false }, { status: 401 });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid form" }, { status: 400 });
  }

  const alt = String(form.get("alt") || "");
  const folder = String(form.get("folder") || "general");
  const caption = String(form.get("caption") || "");
  const files = form.getAll("file").filter((f): f is File => f instanceof File);

  if (!files.length) {
    return NextResponse.json({ ok: false, error: "File required" }, { status: 400 });
  }

  try {
    const assets: MediaAsset[] = [];
    for (const file of files) {
      if (file.size === 0) continue;
      assets.push(await saveOne(file, alt || file.name, folder, caption));
    }

    const db = await updateDatabase((current) => {
      current.media = [...assets, ...current.media];
    });

    await pushActivity(session.name, "uploaded", `${assets.length} media file(s)`);
    await pushNotification("success", "Upload complete", `${assets.length} file(s) uploaded`);

    return NextResponse.json(
      { ok: true, data: assets[0], all: db.media, folders: db.mediaFolders },
      { status: 201 }
    );
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: e instanceof Error ? e.message : "Upload failed" },
      { status: 400 }
    );
  }
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false }, { status: 401 });
  const body = await request.json();

  if (body.action === "createFolder") {
    const name = String(body.name || "").trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-");
    if (!name) {
      return NextResponse.json({ ok: false, error: "Folder name required" }, { status: 400 });
    }
    const db = await updateDatabase((current) => {
      if (!current.mediaFolders.some((f) => f.name.toLowerCase() === name)) {
        current.mediaFolders = [
          {
            id: newId("folder"),
            name,
            parentId: null,
            createdAt: new Date().toISOString(),
          },
          ...current.mediaFolders,
        ];
      }
    });
    return NextResponse.json({ ok: true, folders: db.mediaFolders });
  }

  const id = String(body.id || "");
  if (!id) return NextResponse.json({ ok: false, error: "Missing id" }, { status: 400 });

  const db = await updateDatabase((current) => {
    current.media = current.media.map((m) =>
      m.id === id
        ? {
            ...m,
            name: body.name !== undefined ? String(body.name) : m.name,
            alt: body.alt !== undefined ? String(body.alt) : m.alt,
            caption: body.caption !== undefined ? String(body.caption) : m.caption,
            folder: body.folder !== undefined ? String(body.folder) : m.folder,
            updatedAt: new Date().toISOString(),
          }
        : m
    );
  });

  return NextResponse.json({ ok: true, all: db.media });
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ ok: false, error: "Missing id" }, { status: 400 });
  }

  let removedUrl = "";
  let optimized = "";
  const db = await updateDatabase((current) => {
    const found = current.media.find((m) => m.id === id);
    removedUrl = found?.url || "";
    optimized = found?.optimizedUrl || "";
    current.media = current.media.filter((m) => m.id !== id);
  });

  for (const url of [removedUrl, optimized]) {
    if (!url) continue;
    try {
      if (url.includes("blob.vercel-storage.com") || url.startsWith("https://")) {
        await del(url, { token: process.env.BLOB_READ_WRITE_TOKEN });
      }
    } catch {
      /* ignore missing blobs */
    }
  }

  await pushActivity(session.name, "deleted", `media ${id}`);
  return NextResponse.json({ ok: true, all: db.media });
}

function guessExt(mime: string) {
  if (mime === "image/png") return ".png";
  if (mime === "image/jpeg") return ".jpg";
  if (mime === "image/webp") return ".webp";
  if (mime === "image/gif") return ".gif";
  if (mime === "image/svg+xml") return ".svg";
  if (mime === "application/pdf") return ".pdf";
  if (mime === "video/mp4") return ".mp4";
  return "";
}

function extFromName(name: string) {
  const m = name.match(/\.[a-zA-Z0-9]+$/);
  return m ? m[0].toLowerCase() : "";
}
