"use client";

import { useEffect, useState } from "react";
import type { ConnectionStatus, IntegrationsConfig } from "@/cms/types";
import { AdminShell } from "@/components/admin/AdminShell";
import { Field, TextInput } from "@/components/admin/Field";
import { StatusPill } from "@/components/admin/StatusPill";
import { adminFetch } from "@/components/admin/useAdminApi";
import { useToast } from "@/components/admin/Toast";

type PixelKey = "clarity" | "metaPixel" | "linkedinInsight";

const META: Record<
  PixelKey,
  { title: string; description: string; label: string; placeholder: string; testTarget: string }
> = {
  clarity: {
    title: "Microsoft Clarity",
    description: "Session recordings and heatmaps. Paste your Clarity project ID.",
    label: "Clarity Project ID",
    placeholder: "abcdefghij",
    testTarget: "clarity",
  },
  metaPixel: {
    title: "Meta Pixel",
    description: "Facebook / Instagram conversion tracking pixel.",
    label: "Pixel ID",
    placeholder: "123456789012345",
    testTarget: "metaPixel",
  },
  linkedinInsight: {
    title: "LinkedIn Insight Tag",
    description: "LinkedIn campaign conversion and retargeting partner ID.",
    label: "Partner ID",
    placeholder: "123456",
    testTarget: "linkedinInsight",
  },
};

export function PixelIntegrationPage({ pixelKey }: { pixelKey: PixelKey }) {
  const meta = META[pixelKey];
  const { notify } = useToast();
  const [data, setData] = useState<IntegrationsConfig | null>(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const res = await adminFetch<{ data: IntegrationsConfig }>(
      "/api/admin/singleton/integrations"
    );
    setData(res.data);
  };

  useEffect(() => {
    void load();
  }, [pixelKey]);

  if (!data) {
    return (
      <AdminShell title={meta.title} description="Loading…">
        <p className="text-sm text-slate-500">Loading…</p>
      </AdminShell>
    );
  }

  const cfg = data[pixelKey];

  return (
    <AdminShell
      title={meta.title}
      description={meta.description}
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
              notify("success", "Settings saved");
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
      <div className="admin-card max-w-xl space-y-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={cfg.enabled}
              onChange={(e) =>
                setData({
                  ...data,
                  [pixelKey]: { ...cfg, enabled: e.target.checked },
                })
              }
            />
            Enable
          </label>
          <StatusPill status={cfg.connectionStatus} />
        </div>
        <Field label={meta.label}>
          <TextInput
            value={cfg.id}
            onChange={(e) =>
              setData({
                ...data,
                [pixelKey]: { ...cfg, id: e.target.value },
              })
            }
            placeholder={meta.placeholder}
          />
        </Field>
        <button
          type="button"
          className="admin-btn admin-btn-ghost"
          onClick={async () => {
            try {
              const res = await adminFetch<{
                ok: boolean;
                status: ConnectionStatus;
                error?: string;
                data: IntegrationsConfig;
              }>("/api/admin/integrations/test", {
                method: "POST",
                body: JSON.stringify({
                  target: meta.testTarget,
                  id: cfg.id.trim(),
                }),
              });
              setData(res.data);
              notify(
                res.ok ? "success" : "error",
                res.ok ? "Connected" : "Test failed",
                res.error
              );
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
