"use client";

import { useEffect, useState } from "react";
import type { IntegrationsConfig } from "@/cms/types";
import { AdminShell } from "@/components/admin/AdminShell";
import { Field, Select, TextInput } from "@/components/admin/Field";
import { StatusPill } from "@/components/admin/StatusPill";
import { adminFetch } from "@/components/admin/useAdminApi";
import { useToast } from "@/components/admin/Toast";

export default function RecaptchaPage() {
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
      <AdminShell title="reCAPTCHA" description="Loading…">
        <p className="text-sm text-slate-500">Loading…</p>
      </AdminShell>
    );
  }

  const captcha = data.recaptcha;

  return (
    <AdminShell
      title="reCAPTCHA"
      description="Protect contact forms with Google reCAPTCHA (v3 recommended — invisible, no UI change)."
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
              notify("success", "reCAPTCHA settings saved");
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
              checked={captcha.enabled}
              onChange={(e) =>
                setData({
                  ...data,
                  recaptcha: { ...captcha, enabled: e.target.checked },
                })
              }
            />
            Enable reCAPTCHA on contact forms
          </label>
          <StatusPill status={captcha.connectionStatus} />
        </div>
        <Field label="Version">
          <Select
            value={captcha.version}
            onChange={(e) =>
              setData({
                ...data,
                recaptcha: {
                  ...captcha,
                  version: e.target.value === "v2" ? "v2" : "v3",
                },
              })
            }
          >
            <option value="v3">v3 (invisible)</option>
            <option value="v2">v2 (checkbox)</option>
          </Select>
        </Field>
        <Field label="Site key (public)">
          <TextInput
            value={captcha.siteKey}
            onChange={(e) =>
              setData({
                ...data,
                recaptcha: { ...captcha, siteKey: e.target.value },
              })
            }
          />
        </Field>
        <Field label="Secret key (server)" hint="Stored in CMS — never exposed to the browser">
          <TextInput
            type="password"
            value={captcha.secretKey}
            onChange={(e) =>
              setData({
                ...data,
                recaptcha: { ...captcha, secretKey: e.target.value },
              })
            }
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
                  target: "recaptcha",
                  siteKey: captcha.siteKey,
                  secretKey: captcha.secretKey,
                }),
              });
              setData(res.data);
              notify(res.ok ? "success" : "error", res.ok ? "Connected" : "Test failed", res.error);
            } catch (e) {
              notify("error", "Test failed", e instanceof Error ? e.message : "");
            }
          }}
        >
          Test keys
        </button>
      </div>
    </AdminShell>
  );
}
