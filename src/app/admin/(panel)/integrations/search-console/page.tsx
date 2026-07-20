"use client";

import { useEffect, useState } from "react";
import type { IntegrationsConfig } from "@/cms/types";
import { AdminShell } from "@/components/admin/AdminShell";
import { Field, TextArea, TextInput } from "@/components/admin/Field";
import { StatusPill } from "@/components/admin/StatusPill";
import { adminFetch } from "@/components/admin/useAdminApi";
import { useToast } from "@/components/admin/Toast";

export default function SearchConsolePage() {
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
      <AdminShell title="Google Search Console" description="Loading…">
        <p className="text-sm text-slate-500">Loading…</p>
      </AdminShell>
    );
  }

  return (
    <AdminShell
      title="Google Search Console"
      description="Inject verification meta tags into the site head automatically."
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
              notify("success", "Search Console settings saved");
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
              checked={data.searchConsole.enabled}
              onChange={(e) =>
                setData({
                  ...data,
                  searchConsole: {
                    ...data.searchConsole,
                    enabled: e.target.checked,
                  },
                })
              }
            />
            Enable verification
          </label>
          <StatusPill status={data.searchConsole.connectionStatus} />
        </div>

        <Field
          label="Verification Token"
          hint="Content value for google-site-verification"
        >
          <TextInput
            value={data.searchConsole.verificationToken}
            onChange={(e) =>
              setData({
                ...data,
                searchConsole: {
                  ...data.searchConsole,
                  verificationToken: e.target.value.trim(),
                },
              })
            }
          />
        </Field>

        <Field
          label="Verification Meta Tag"
          hint="Optional full meta tag HTML (token is extracted if provided)"
          className="sm:col-span-2"
        >
          <TextArea
            rows={3}
            value={data.searchConsole.verificationMetaTag}
            onChange={(e) =>
              setData({
                ...data,
                searchConsole: {
                  ...data.searchConsole,
                  verificationMetaTag: e.target.value,
                },
              })
            }
            placeholder='<meta name="google-site-verification" content="..." />'
          />
        </Field>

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
                  target: "searchConsole",
                  verificationToken: data.searchConsole.verificationToken,
                  verificationMetaTag: data.searchConsole.verificationMetaTag,
                }),
              });
              setData(res.data);
              notify(
                res.ok ? "success" : "error",
                res.ok ? "Verification ready" : res.error || "Test failed"
              );
            } catch (e) {
              notify("error", e instanceof Error ? e.message : "Test failed");
            }
          }}
        >
          Validate
        </button>
      </div>
    </AdminShell>
  );
}
