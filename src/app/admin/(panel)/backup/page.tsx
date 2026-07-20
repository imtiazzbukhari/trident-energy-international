"use client";

import { useEffect, useState } from "react";
import type { BackupRecord } from "@/cms/types";
import { AdminShell } from "@/components/admin/AdminShell";
import { adminFetch } from "@/components/admin/useAdminApi";
import { useToast } from "@/components/admin/Toast";

export default function BackupPage() {
  const { notify } = useToast();
  const [importing, setImporting] = useState(false);
  const [backups, setBackups] = useState<BackupRecord[]>([]);
  const [autoEnabled, setAutoEnabled] = useState(false);
  const [cron, setCron] = useState("daily");

  const load = async () => {
    const res = await adminFetch<{
      data: {
        backups?: BackupRecord[];
        settings?: { autoBackupEnabled?: boolean; autoBackupCron?: string };
      };
    }>("/api/admin/content");
    setBackups(res.data.backups || []);
    setAutoEnabled(Boolean(res.data.settings?.autoBackupEnabled));
    setCron(res.data.settings?.autoBackupCron || "daily");
  };

  useEffect(() => {
    void load();
  }, []);

  return (
    <AdminShell
      title="Backup System"
      description="Manual export/import, restore, and automatic daily/weekly backups to Vercel Blob."
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="admin-card p-6">
          <h2 className="text-lg font-semibold">Export / download</h2>
          <p className="mt-2 text-sm text-slate-500">
            Download a full JSON backup of content, media metadata, forms, users, and settings.
          </p>
          <a className="admin-btn admin-btn-primary mt-5 inline-flex" href="/api/admin/backup">
            Download full backup
          </a>
        </div>
        <div className="admin-card p-6">
          <h2 className="text-lg font-semibold">Import / restore</h2>
          <p className="mt-2 text-sm text-slate-500">
            Restore from a previous backup file. This replaces the current CMS database.
          </p>
          <label className="admin-btn admin-btn-ghost mt-5 inline-flex cursor-pointer">
            {importing ? "Restoring…" : "Choose backup file"}
            <input
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                if (!confirm("Restore this backup and overwrite current CMS data?")) return;
                setImporting(true);
                try {
                  const text = await file.text();
                  const json = JSON.parse(text);
                  const res = await fetch("/api/admin/backup", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(json),
                  });
                  if (!res.ok) throw new Error("Restore failed");
                  notify("success", "Backup restored");
                  await load();
                } catch (err) {
                  notify("error", "Restore failed", err instanceof Error ? err.message : "");
                } finally {
                  setImporting(false);
                }
              }}
            />
          </label>
        </div>
      </div>

      <div className="admin-card mt-4 p-6">
        <h2 className="text-lg font-semibold">Automatic backups</h2>
        <p className="mt-2 text-sm text-slate-500">
          Vercel Cron runs daily (03:00 UTC) and weekly (Sunday 04:00 UTC). Requires{" "}
          <code className="text-xs">CRON_SECRET</code> and{" "}
          <code className="text-xs">BLOB_READ_WRITE_TOKEN</code>.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <label className="inline-flex items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={autoEnabled}
              onChange={(e) => setAutoEnabled(e.target.checked)}
            />
            Enable automatic backups
          </label>
          <select
            className="admin-select w-auto"
            value={cron}
            onChange={(e) => setCron(e.target.value)}
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
          </select>
          <button
            type="button"
            className="admin-btn admin-btn-primary"
            onClick={async () => {
              try {
                const current = await adminFetch<{
                  data: Record<string, unknown>;
                }>("/api/admin/singleton/settings");
                await adminFetch("/api/admin/singleton/settings", {
                  method: "PUT",
                  body: JSON.stringify({
                    data: {
                      ...current.data,
                      autoBackupEnabled: autoEnabled,
                      autoBackupCron: cron,
                    },
                  }),
                });
                notify("success", "Auto-backup preferences saved");
                await load();
              } catch (e) {
                notify("error", "Save failed", e instanceof Error ? e.message : "");
              }
            }}
          >
            Save schedule
          </button>
        </div>
      </div>

      <div className="admin-card mt-4 p-6">
        <h2 className="text-lg font-semibold">Backup history</h2>
        {backups.length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">No automatic backups recorded yet.</p>
        ) : (
          <ul className="mt-3 divide-y divide-slate-100">
            {backups.slice(0, 20).map((b) => (
              <li key={b.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                <div>
                  <p className="font-medium text-slate-800">
                    {b.trigger} · {(b.sizeBytes / 1024).toFixed(1)} KB
                  </p>
                  <p className="text-xs text-slate-500">{b.createdAt}</p>
                </div>
                {b.blobUrl ? (
                  <a
                    href={b.blobUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="admin-btn admin-btn-ghost !py-1.5 text-xs"
                  >
                    Download
                  </a>
                ) : (
                  <span className="text-xs text-slate-400">{b.note || "Metadata only"}</span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </AdminShell>
  );
}
