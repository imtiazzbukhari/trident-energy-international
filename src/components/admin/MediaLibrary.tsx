"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Trash2, Upload, Search } from "lucide-react";
import type { MediaAsset, MediaFolder } from "@/cms/types";
import { AdminShell } from "./AdminShell";
import { adminFetch } from "./useAdminApi";
import { useToast } from "./Toast";

export function MediaLibrary() {
  const [items, setItems] = useState<MediaAsset[]>([]);
  const [folders, setFolders] = useState<MediaFolder[]>([]);
  const [folder, setFolder] = useState("general");
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const [editing, setEditing] = useState<MediaAsset | null>(null);
  const { notify } = useToast();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminFetch<{ data: MediaAsset[]; folders: MediaFolder[] }>(
        `/api/admin/media?folder=${encodeURIComponent(folder)}&q=${encodeURIComponent(q)}`
      );
      setItems(res.data);
      setFolders(res.folders || []);
    } catch (e) {
      notify("error", "Failed to load media", e instanceof Error ? e.message : "");
    } finally {
      setLoading(false);
    }
  }, [folder, q, notify]);

  useEffect(() => {
    void load();
  }, [load]);

  const uploadFiles = async (fileList: FileList | File[]) => {
    const files = Array.from(fileList);
    if (!files.length) return;
    setUploading(true);
    setProgress(10);
    try {
      const body = new FormData();
      files.forEach((f) => body.append("file", f));
      body.append("folder", folder);
      setProgress(45);
      await adminFetch("/api/admin/media", { method: "POST", body });
      setProgress(100);
      notify("success", "Upload complete", `${files.length} file(s) uploaded`);
      await load();
    } catch (e) {
      notify("error", "Upload failed", e instanceof Error ? e.message : "");
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  const filtered = useMemo(() => items, [items]);

  return (
    <AdminShell
      title="Media Library"
      description="Drag & drop uploads, folders, WebP optimization, search, and metadata."
      actions={
        <label className="admin-btn admin-btn-primary cursor-pointer">
          <Upload className="size-4" />
          {uploading ? "Uploading…" : "Upload files"}
          <input
            type="file"
            className="hidden"
            multiple
            accept="image/*,.pdf,.doc,.docx,video/mp4"
            disabled={uploading}
            onChange={(e) => e.target.files && uploadFiles(e.target.files)}
          />
        </label>
      }
    >
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {["general", ...folders.map((f) => f.name.toLowerCase())].map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setFolder(name)}
            className={
              folder === name
                ? "admin-btn admin-btn-primary !py-1.5"
                : "admin-btn admin-btn-ghost !py-1.5"
            }
          >
            {name}
          </button>
        ))}
        <button
          type="button"
          className="admin-btn admin-btn-ghost !py-1.5"
          onClick={async () => {
            const name = window.prompt("New folder name");
            if (!name?.trim()) return;
            try {
              const res = await adminFetch<{ folders: MediaFolder[] }>(
                "/api/admin/media",
                {
                  method: "PATCH",
                  body: JSON.stringify({ action: "createFolder", name }),
                }
              );
              setFolders(res.folders || []);
              setFolder(name.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-"));
              notify("success", "Folder created");
            } catch (e) {
              notify("error", "Folder failed", e instanceof Error ? e.message : "");
            }
          }}
        >
          + Folder
        </button>
      </div>

      <div className="relative mb-4 max-w-md">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
        <input
          className="admin-input !pl-9"
          placeholder="Search media…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      <div
        className={`admin-card mb-5 border-2 border-dashed p-8 text-center transition ${
          dragOver ? "border-sky-400 bg-sky-50" : "border-slate-200"
        }`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          if (e.dataTransfer.files?.length) void uploadFiles(e.dataTransfer.files);
        }}
      >
        <p className="text-sm font-semibold text-slate-700">
          Drag & drop images, videos, or PDFs here
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Multiple files supported · Images auto-converted to WebP
        </p>
        {uploading ? (
          <div className="mx-auto mt-4 h-2 w-48 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full bg-sky-500 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        ) : null}
      </div>

      <div className="admin-card p-5">
        {loading ? (
          <p className="text-sm text-slate-500">Loading…</p>
        ) : filtered.length === 0 ? (
          <p className="text-sm text-slate-500">No files in this folder.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((item) => {
              const isImage = item.mimeType.startsWith("image/");
              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-lg border border-slate-200"
                >
                  <div className="flex aspect-video items-center justify-center bg-slate-50">
                    {isImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.optimizedUrl || item.url}
                        alt={item.alt}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="px-3 text-center text-xs font-semibold uppercase tracking-wide text-slate-500">
                        {item.mimeType || "File"}
                      </span>
                    )}
                  </div>
                  <div className="space-y-2 p-3">
                    <p className="truncate text-sm font-semibold">{item.name}</p>
                    <p className="truncate text-xs text-slate-500">
                      {item.optimizedUrl || item.url}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        className="admin-btn admin-btn-ghost !px-3 !py-1.5 text-xs"
                        onClick={async () => {
                          await navigator.clipboard.writeText(
                            item.optimizedUrl || item.url
                          );
                          notify("success", "URL copied");
                        }}
                      >
                        Copy URL
                      </button>
                      <button
                        type="button"
                        className="admin-btn admin-btn-ghost !px-3 !py-1.5 text-xs"
                        onClick={() => setEditing(item)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="admin-btn admin-btn-danger !px-3 !py-1.5"
                        onClick={async () => {
                          if (!confirm("Delete this file?")) return;
                          await adminFetch(
                            `/api/admin/media?id=${encodeURIComponent(item.id)}`,
                            { method: "DELETE" }
                          );
                          notify("success", "File deleted");
                          await load();
                        }}
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {editing ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="admin-card w-full max-w-md p-5">
            <h3 className="text-lg font-semibold">Edit media</h3>
            <div className="mt-4 space-y-3">
              <input
                className="admin-input"
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                placeholder="Name"
              />
              <input
                className="admin-input"
                value={editing.alt}
                onChange={(e) => setEditing({ ...editing, alt: e.target.value })}
                placeholder="Alt text"
              />
              <input
                className="admin-input"
                value={editing.caption}
                onChange={(e) =>
                  setEditing({ ...editing, caption: e.target.value })
                }
                placeholder="Caption"
              />
              <input
                className="admin-input"
                value={editing.folder}
                onChange={(e) =>
                  setEditing({ ...editing, folder: e.target.value })
                }
                placeholder="Folder"
              />
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                className="admin-btn admin-btn-ghost"
                onClick={() => setEditing(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="admin-btn admin-btn-primary"
                onClick={async () => {
                  await adminFetch("/api/admin/media", {
                    method: "PATCH",
                    body: JSON.stringify(editing),
                  });
                  notify("success", "Media updated");
                  setEditing(null);
                  await load();
                }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </AdminShell>
  );
}
