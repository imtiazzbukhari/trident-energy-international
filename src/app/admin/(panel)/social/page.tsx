"use client";

import { useEffect, useState } from "react";
import type { SocialLinks, SocialPlatform } from "@/cms/types";
import { AdminShell } from "@/components/admin/AdminShell";
import { Field, TextInput } from "@/components/admin/Field";
import { adminFetch } from "@/components/admin/useAdminApi";
import { useToast } from "@/components/admin/Toast";

export default function SocialPage() {
  const [data, setData] = useState<SocialLinks | null>(null);
  const [saving, setSaving] = useState(false);
  const { notify } = useToast();

  useEffect(() => {
    void adminFetch<{ data: SocialLinks }>("/api/admin/singleton/social").then(
      (res) => setData(res.data)
    );
  }, []);

  if (!data) {
    return (
      <AdminShell title="Social Links Manager" description="Loading…">
        <p className="text-sm text-slate-500">Loading…</p>
      </AdminShell>
    );
  }

  const update = (id: string, patch: Partial<SocialPlatform>) => {
    setData({
      ...data,
      platforms: data.platforms.map((p) =>
        p.id === id ? { ...p, ...patch } : p
      ),
    });
  };

  return (
    <AdminShell
      title="Social Links Manager"
      description="Enable platforms and control where they appear. Footer, contact, and schema update automatically."
      actions={
        <button
          type="button"
          className="admin-btn admin-btn-primary"
          disabled={saving}
          onClick={async () => {
            setSaving(true);
            try {
              const res = await adminFetch<{ data: SocialLinks }>(
                "/api/admin/singleton/social",
                { method: "PUT", body: JSON.stringify({ data }) }
              );
              setData(res.data);
              notify("success", "Social links saved");
            } catch (e) {
              notify("error", e instanceof Error ? e.message : "Save failed");
            } finally {
              setSaving(false);
            }
          }}
        >
          {saving ? "Saving…" : "Save Links"}
        </button>
      }
    >
      <div className="space-y-4">
        {data.platforms.map((platform) => (
          <div key={platform.id} className="admin-card space-y-3 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-slate-900">
                {platform.label}
              </h2>
              <label className="inline-flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={platform.enabled}
                  onChange={(e) =>
                    update(platform.id, { enabled: e.target.checked })
                  }
                />
                Enable
              </label>
            </div>
            <Field label="URL">
              <TextInput
                type="url"
                value={platform.url}
                onChange={(e) => update(platform.id, { url: e.target.value })}
                placeholder={`https://${platform.id}.com/...`}
              />
            </Field>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-700">
              {(
                [
                  ["openInNewTab", "Open in New Tab"],
                  ["showInHeader", "Show in Header"],
                  ["showInFooter", "Show in Footer"],
                  ["showOnContact", "Show on Contact Page"],
                  ["showFloating", "Show Floating Icons"],
                ] as const
              ).map(([key, label]) => (
                <label key={key} className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={Boolean(platform[key])}
                    onChange={(e) =>
                      update(platform.id, { [key]: e.target.checked })
                    }
                  />
                  {label}
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
