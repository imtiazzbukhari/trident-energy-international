"use client";

import { useEffect, useState } from "react";
import type { IntegrationsConfig } from "@/cms/types";
import { AdminShell } from "@/components/admin/AdminShell";
import { Field, TextInput, TextArea } from "@/components/admin/Field";
import { StatusPill } from "@/components/admin/StatusPill";
import { adminFetch } from "@/components/admin/useAdminApi";
import { useToast } from "@/components/admin/Toast";

export default function GoogleMapsIntegrationPage() {
  const [data, setData] = useState<IntegrationsConfig | null>(null);
  const [saving, setSaving] = useState(false);
  const { notify } = useToast();

  const load = async () => {
    const res = await adminFetch<{ data: IntegrationsConfig }>(
      "/api/admin/singleton/integrations"
    );
    setData(res.data);
  };

  useEffect(() => {
    void load();
  }, []);

  if (!data) {
    return (
      <AdminShell title="Google Maps" description="Loading…">
        <p className="text-sm text-slate-500">Loading…</p>
      </AdminShell>
    );
  }

  const maps = data.googleMaps;

  return (
    <AdminShell
      title="Google Maps"
      description="API key and default embed URL used by Company Profile and Contact pages."
      actions={
        <button
          type="button"
          className="admin-btn admin-btn-primary"
          disabled={saving}
          onClick={async () => {
            setSaving(true);
            try {
              await adminFetch("/api/admin/singleton/integrations", {
                method: "PUT",
                body: JSON.stringify({ data }),
              });
              notify("success", "Google Maps settings saved");
              await load();
            } catch (e) {
              notify("error", e instanceof Error ? e.message : "Save failed");
            } finally {
              setSaving(false);
            }
          }}
        >
          {saving ? "Saving…" : "Save Settings"}
        </button>
      }
    >
      <div className="admin-card max-w-2xl space-y-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={maps.enabled}
              onChange={(e) =>
                setData({
                  ...data,
                  googleMaps: { ...maps, enabled: e.target.checked },
                })
              }
            />
            Enable Google Maps integration
          </label>
          <StatusPill status={maps.connectionStatus} />
        </div>
        <Field label="Maps JavaScript API key" hint="Optional — used for advanced embeds">
          <TextInput
            value={maps.apiKey}
            onChange={(e) =>
              setData({
                ...data,
                googleMaps: { ...maps, apiKey: e.target.value },
              })
            }
            placeholder="AIza..."
          />
        </Field>
        <Field label="Default embed URL">
          <TextArea
            rows={3}
            value={maps.defaultEmbedUrl}
            onChange={(e) =>
              setData({
                ...data,
                googleMaps: { ...maps, defaultEmbedUrl: e.target.value },
              })
            }
            placeholder="https://www.google.com/maps/embed?..."
          />
        </Field>
        <button
          type="button"
          className="admin-btn admin-btn-ghost"
          onClick={async () => {
            try {
              const res = await adminFetch<{
                ok: boolean;
                status: string;
                error?: string;
                data: IntegrationsConfig;
              }>("/api/admin/integrations/test", {
                method: "POST",
                body: JSON.stringify({
                  target: "googleMaps",
                  apiKey: maps.apiKey,
                  defaultEmbedUrl: maps.defaultEmbedUrl,
                }),
              });
              setData(res.data);
              notify(res.ok ? "success" : "error", res.ok ? "Connected" : "Test failed", res.error);
            } catch (e) {
              notify("error", "Test failed", e instanceof Error ? e.message : "");
            }
          }}
        >
          Test connection
        </button>
      </div>
    </AdminShell>
  );
}
