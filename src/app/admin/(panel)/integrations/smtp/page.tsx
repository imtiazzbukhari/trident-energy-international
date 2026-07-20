"use client";

import { useEffect, useState } from "react";
import type { SmtpConfig } from "@/cms/types";
import { AdminShell } from "@/components/admin/AdminShell";
import { Field, Select, TextInput } from "@/components/admin/Field";
import { StatusPill } from "@/components/admin/StatusPill";
import { adminFetch } from "@/components/admin/useAdminApi";
import { useToast } from "@/components/admin/Toast";

export default function SmtpPage() {
  const [data, setData] = useState<SmtpConfig | null>(null);
  const [saving, setSaving] = useState(false);
  const { notify } = useToast();

  const load = async () => {
    const res = await adminFetch<{ data: SmtpConfig }>("/api/admin/singleton/smtp");
    setData(res.data);
  };

  useEffect(() => {
    void load();
  }, []);

  if (!data) {
    return (
      <AdminShell title="SMTP Settings" description="Loading…">
        <p className="text-sm text-slate-500">Loading…</p>
      </AdminShell>
    );
  }

  return (
    <AdminShell
      title="SMTP Settings"
      description="Configure outbound email for admin notifications, visitor confirmations, and form replies."
      actions={
        <button
          type="button"
          className="admin-btn admin-btn-primary"
          disabled={saving}
          onClick={async () => {
            setSaving(true);
            try {
              await adminFetch("/api/admin/singleton/smtp", {
                method: "PUT",
                body: JSON.stringify({ data }),
              });
              notify("success", "SMTP settings saved");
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
              checked={data.enabled}
              onChange={(e) => setData({ ...data, enabled: e.target.checked })}
            />
            Enable SMTP / Contact Form Integration
          </label>
          <StatusPill status={data.connectionStatus} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="SMTP Host">
            <TextInput
              value={data.host}
              onChange={(e) => setData({ ...data, host: e.target.value })}
              placeholder="smtp.example.com"
            />
          </Field>
          <Field label="SMTP Port">
            <TextInput
              value={data.port}
              onChange={(e) => setData({ ...data, port: e.target.value })}
              placeholder="587"
            />
          </Field>
          <Field label="Encryption">
            <Select
              value={data.encryption}
              onChange={(e) =>
                setData({
                  ...data,
                  encryption: e.target.value as SmtpConfig["encryption"],
                })
              }
            >
              <option value="tls">TLS</option>
              <option value="ssl">SSL</option>
              <option value="none">None</option>
            </Select>
          </Field>
          <Field label="Username">
            <TextInput
              value={data.username}
              onChange={(e) => setData({ ...data, username: e.target.value })}
              autoComplete="off"
            />
          </Field>
          <Field label="Password" className="sm:col-span-2">
            <TextInput
              type="password"
              value={data.password}
              onChange={(e) => setData({ ...data, password: e.target.value })}
              autoComplete="new-password"
            />
          </Field>
          <Field label="Sender Name">
            <TextInput
              value={data.senderName}
              onChange={(e) => setData({ ...data, senderName: e.target.value })}
            />
          </Field>
          <Field label="Sender Email">
            <TextInput
              type="email"
              value={data.senderEmail}
              onChange={(e) => setData({ ...data, senderEmail: e.target.value })}
            />
          </Field>
          <Field label="Reply-To Email">
            <TextInput
              type="email"
              value={data.replyToEmail}
              onChange={(e) => setData({ ...data, replyToEmail: e.target.value })}
            />
          </Field>
          <Field label="Admin Email (form notifications)">
            <TextInput
              type="email"
              value={data.adminEmail}
              onChange={(e) => setData({ ...data, adminEmail: e.target.value })}
            />
          </Field>
        </div>

        {data.lastError ? (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
            {data.lastError}
          </p>
        ) : null}

        <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-4">
          <button
            type="button"
            className="admin-btn admin-btn-ghost"
            onClick={async () => {
              try {
                const res = await adminFetch<{ ok: boolean; error?: string }>(
                  "/api/admin/smtp/test",
                  {
                    method: "POST",
                    body: JSON.stringify({ mode: "verify", smtp: data }),
                  }
                );
                notify(
                  res.ok ? "success" : "error",
                  res.ok ? "SMTP connection verified" : res.error || "Failed"
                );
                await load();
              } catch (e) {
                notify("error", e instanceof Error ? e.message : "Test failed");
              }
            }}
          >
            Test Connection
          </button>
          <button
            type="button"
            className="admin-btn admin-btn-ghost"
            onClick={async () => {
              try {
                const res = await adminFetch<{ ok: boolean; error?: string }>(
                  "/api/admin/smtp/test",
                  {
                    method: "POST",
                    body: JSON.stringify({
                      mode: "email",
                      smtp: data,
                      to: data.adminEmail,
                    }),
                  }
                );
                notify(
                  res.ok ? "success" : "error",
                  res.ok ? "Test email sent" : res.error || "Failed"
                );
                await load();
              } catch (e) {
                notify("error", e instanceof Error ? e.message : "Test failed");
              }
            }}
          >
            Test Email
          </button>
        </div>

        <div className="rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
          <p className="font-semibold text-slate-800">Contact Form Integration</p>
          <p className="mt-1">
            When enabled, every contact form submission is saved to Form Inbox, emailed
            to the Admin Email, and confirmed to the visitor automatically.
          </p>
        </div>
      </div>
    </AdminShell>
  );
}
