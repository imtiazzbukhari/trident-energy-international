"use client";

import { useEffect, useState } from "react";
import type { IntegrationsConfig } from "@/cms/types";
import { AdminShell } from "@/components/admin/AdminShell";
import { Field, TextInput } from "@/components/admin/Field";
import { StatusPill } from "@/components/admin/StatusPill";
import { adminFetch } from "@/components/admin/useAdminApi";
import { useToast } from "@/components/admin/Toast";

export default function Ga4Page() {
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
      <AdminShell title="Google Analytics 4" description="Loading…">
        <p className="text-sm text-slate-500">Loading…</p>
      </AdminShell>
    );
  }

  return (
    <AdminShell
      title="Google Analytics 4"
      description="Enable GA4 and inject the measurement script site-wide automatically."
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
              notify("success", "GA4 settings saved");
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
      <div className="admin-card space-y-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={data.ga4.enabled}
              onChange={(e) =>
                setData({
                  ...data,
                  ga4: { ...data.ga4, enabled: e.target.checked },
                })
              }
            />
            Enable Analytics
          </label>
          <StatusPill status={data.ga4.connectionStatus} />
        </div>

        <Field label="Measurement ID" hint="Format: G-XXXXXXXXXX">
          <TextInput
            value={data.ga4.measurementId}
            onChange={(e) =>
              setData({
                ...data,
                ga4: { ...data.ga4, measurementId: e.target.value.trim() },
              })
            }
            placeholder="G-XXXXXXXXXX"
          />
        </Field>

        {data.ga4.lastError ? (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
            {data.ga4.lastError}
          </p>
        ) : null}

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="admin-btn admin-btn-ghost"
            onClick={async () => {
              try {
                const res = await adminFetch<{
                  ok: boolean;
                  error?: string;
                  data: IntegrationsConfig;
                }>("/api/admin/integrations/test", {
                  method: "POST",
                  body: JSON.stringify({
                    target: "ga4",
                    measurementId: data.ga4.measurementId,
                  }),
                });
                setData(res.data);
                notify(
                  res.ok ? "success" : "error",
                  res.ok ? "Connection verified" : res.error || "Test failed"
                );
              } catch (e) {
                notify("error", e instanceof Error ? e.message : "Test failed");
              }
            }}
          >
            Test Connection
          </button>
          <p className="self-center text-xs text-slate-500">
            Last tested:{" "}
            {data.ga4.lastTestedAt
              ? new Date(data.ga4.lastTestedAt).toLocaleString()
              : "Never"}
          </p>
        </div>
      </div>
    </AdminShell>
  );
}
