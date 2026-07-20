"use client";

import { useEffect, useState } from "react";
import type { ContactInfo } from "@/cms/types";
import { AdminShell } from "@/components/admin/AdminShell";
import { Field, TextArea, TextInput } from "@/components/admin/Field";
import { adminFetch } from "@/components/admin/useAdminApi";
import { useToast } from "@/components/admin/Toast";

const fields: {
  key: keyof ContactInfo;
  label: string;
  type?: "textarea";
  span?: 1 | 2;
}[] = [
  { key: "phone", label: "Phone" },
  { key: "salesPhone", label: "Sales Phone" },
  { key: "supportPhone", label: "Support Phone" },
  { key: "emergencyPhone", label: "Emergency Phone" },
  { key: "emergencyContact", label: "Emergency Contact", span: 2 },
  { key: "email", label: "General Email" },
  { key: "salesEmail", label: "Sales Email" },
  { key: "supportEmail", label: "Support Email" },
  { key: "careersEmail", label: "Careers Email" },
  { key: "address", label: "Primary Address", type: "textarea", span: 2 },
  { key: "headOfficeAddress", label: "Head Office Address", type: "textarea", span: 2 },
  { key: "officeLocations", label: "Office Locations", type: "textarea", span: 2 },
  { key: "hours", label: "Business Hours", span: 2 },
  { key: "supportHours", label: "Support Hours", span: 2 },
  { key: "googleMapsUrl", label: "Google Maps URL", span: 2 },
  { key: "mapEmbedUrl", label: "Google Maps Embed", type: "textarea", span: 2 },
  { key: "whatsapp", label: "WhatsApp Number", span: 2 },
];

export default function ContactAdminPage() {
  const [data, setData] = useState<ContactInfo | null>(null);
  const [saving, setSaving] = useState(false);
  const { notify } = useToast();

  useEffect(() => {
    void adminFetch<{ data: ContactInfo }>("/api/admin/singleton/contact").then(
      (res) => setData(res.data)
    );
  }, []);

  if (!data) {
    return (
      <AdminShell title="Global Contact Settings" description="Loading…">
        <p className="text-sm text-slate-500">Loading…</p>
      </AdminShell>
    );
  }

  return (
    <AdminShell
      title="Global Contact Settings"
      description="Central phone numbers, emails, addresses, maps, and support hours used across the site."
      actions={
        <button
          type="button"
          className="admin-btn admin-btn-primary"
          disabled={saving}
          onClick={async () => {
            setSaving(true);
            try {
              const res = await adminFetch<{ data: ContactInfo }>(
                "/api/admin/singleton/contact",
                { method: "PUT", body: JSON.stringify({ data }) }
              );
              setData(res.data);
              notify("success", "Contact settings saved");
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
      <div className="admin-card p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map((field) => {
            const value = String(data[field.key] ?? "");
            return (
              <Field
                key={field.key}
                label={field.label}
                className={field.span === 2 ? "sm:col-span-2" : undefined}
              >
                {field.type === "textarea" ? (
                  <TextArea
                    rows={3}
                    value={value}
                    onChange={(e) =>
                      setData({ ...data, [field.key]: e.target.value })
                    }
                  />
                ) : (
                  <TextInput
                    value={value}
                    onChange={(e) =>
                      setData({ ...data, [field.key]: e.target.value })
                    }
                  />
                )}
              </Field>
            );
          })}
        </div>
      </div>
    </AdminShell>
  );
}
