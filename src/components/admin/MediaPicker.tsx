"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, X, Upload } from "lucide-react";
import type { MediaAsset } from "@/cms/types";
import { adminFetch } from "./useAdminApi";

type Accept = "image" | "video" | "pdf" | "any";

export function MediaPicker({
  open,
  onClose,
  onSelect,
  accept = "any",
}: {
  open: boolean;
  onClose: () => void;
  onSelect: (asset: MediaAsset) => void;
  accept?: Accept;
}) {
  const [items, setItems] = useState<MediaAsset[]>([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await adminFetch<{ data: MediaAsset[] }>("/api/admin/media");
      setItems(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) void load();
  }, [open]);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchQ =
        !q ||
        item.name.toLowerCase().includes(q.toLowerCase()) ||
        item.alt.toLowerCase().includes(q.toLowerCase()) ||
        item.folder?.toLowerCase().includes(q.toLowerCase());
      if (!matchQ) return false;
      if (accept === "image") return item.mimeType.startsWith("image/");
      if (accept === "video") return item.mimeType.startsWith("video/");
      if (accept === "pdf")
        return (
          item.mimeType.includes("pdf") ||
          item.mimeType.includes("document") ||
          item.name.toLowerCase().endsWith(".pdf")
        );
      return true;
    });
  }, [items, q, accept]);

  const onUpload = async (files: FileList | null) => {
    if (!files?.length) return;
    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        const body = new FormData();
        body.append("file", file);
        body.append("alt", file.name);
        await adminFetch("/api/admin/media", { method: "POST", body });
      }
      await load();
    } finally {
      setUploading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[130] flex items-end justify-center bg-black/45 p-3 sm:items-center">
      <div className="flex max-h-[90svh] w-full max-w-4xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <div>
            <h3 className="text-base font-semibold">Media Library</h3>
            <p className="text-xs text-slate-500">
              Choose a file - URL is inserted automatically
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 hover:bg-slate-100"
            aria-label="Close"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 px-4 py-3">
          <div className="relative min-w-[12rem] flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
            <input
              className="admin-input !pl-9"
              placeholder="Search media…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <label className="admin-btn admin-btn-primary cursor-pointer">
            <Upload className="size-4" />
            {uploading ? "Uploading…" : "Upload"}
            <input
              type="file"
              className="hidden"
              multiple
              accept={
                accept === "image"
                  ? "image/*"
                  : accept === "video"
                    ? "video/*"
                    : accept === "pdf"
                      ? ".pdf,.doc,.docx"
                      : "image/*,video/*,.pdf,.doc,.docx"
              }
              onChange={(e) => onUpload(e.target.files)}
            />
          </label>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {loading ? (
            <p className="text-sm text-slate-500">Loading…</p>
          ) : filtered.length === 0 ? (
            <p className="text-sm text-slate-500">No matching media files.</p>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {filtered.map((item) => {
                const isImage = item.mimeType.startsWith("image/");
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelect(item)}
                    className="overflow-hidden rounded-lg border border-slate-200 text-left transition hover:border-sky-400 hover:shadow-md"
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
                        <span className="px-2 text-center text-[10px] font-bold tracking-wide text-slate-500 uppercase">
                          {item.mimeType || "File"}
                        </span>
                      )}
                    </div>
                    <div className="p-2">
                      <p className="truncate text-xs font-semibold">{item.name}</p>
                      <p className="truncate text-[10px] text-slate-500">
                        {item.folder || "general"}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function MediaField({
  label,
  value,
  onChange,
  accept = "image",
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  accept?: Accept;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <label className="admin-label">{label}</label>
      <div className="flex flex-wrap items-center gap-2">
        {value && accept === "image" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={value}
            alt=""
            className="size-14 rounded-md border border-slate-200 object-cover"
          />
        ) : null}
        <button
          type="button"
          className="admin-btn admin-btn-primary"
          onClick={() => setOpen(true)}
        >
          Choose {accept === "any" ? "file" : accept}
        </button>
        {value ? (
          <button
            type="button"
            className="admin-btn admin-btn-ghost"
            onClick={() => onChange("")}
          >
            Clear
          </button>
        ) : null}
      </div>
      {value ? (
        <p className="mt-1.5 truncate text-xs text-slate-500">{value}</p>
      ) : null}
      <MediaPicker
        open={open}
        accept={accept}
        onClose={() => setOpen(false)}
        onSelect={(asset) => {
          onChange(asset.optimizedUrl || asset.url);
          setOpen(false);
        }}
      />
    </div>
  );
}
