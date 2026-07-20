"use client";

import { useEffect, useState } from "react";
import type { CompanyProfile } from "@/cms/types";
import { AdminShell } from "@/components/admin/AdminShell";
import { Field, TextArea, TextInput } from "@/components/admin/Field";
import { MediaField } from "@/components/admin/MediaPicker";
import { adminFetch } from "@/components/admin/useAdminApi";
import { useToast } from "@/components/admin/Toast";

const fields: {
  key: keyof CompanyProfile;
  label: string;
  type?: "text" | "textarea" | "media";
  span?: 1 | 2;
}[] = [
  { key: "companyName", label: "Company Name" },
  { key: "legalCompanyName", label: "Legal Company Name" },
  { key: "brandName", label: "Brand Name" },
  { key: "registrationNumber", label: "Company Registration Number" },
  { key: "taxVatNumber", label: "Tax / VAT Number" },
  { key: "foundedYear", label: "Founded Year" },
  { key: "ceo", label: "CEO" },
  { key: "description", label: "Description", type: "textarea", span: 2 },
  { key: "mission", label: "Mission", type: "textarea", span: 2 },
  { key: "vision", label: "Vision", type: "textarea", span: 2 },
  { key: "coreValues", label: "Core Values", type: "textarea", span: 2 },
  { key: "headOfficeAddress", label: "Head Office Address", type: "textarea", span: 2 },
  { key: "officeLocations", label: "Office Locations", type: "textarea", span: 2 },
  { key: "phone", label: "Phone" },
  { key: "salesPhone", label: "Sales Phone" },
  { key: "supportPhone", label: "Support Phone" },
  { key: "emergencyPhone", label: "Emergency Phone" },
  { key: "email", label: "Email" },
  { key: "salesEmail", label: "Sales Email" },
  { key: "supportEmail", label: "Support Email" },
  { key: "careersEmail", label: "Careers Email" },
  { key: "businessHours", label: "Business Hours", span: 2 },
  { key: "googleMapsUrl", label: "Google Maps URL", span: 2 },
  { key: "googleMapsEmbed", label: "Google Maps Embed", type: "textarea", span: 2 },
  { key: "copyrightText", label: "Copyright Text", span: 2 },
  { key: "footerDescription", label: "Footer Description", type: "textarea", span: 2 },
  { key: "companyLogo", label: "Company Logo", type: "media", span: 2 },
  { key: "darkLogo", label: "Dark Logo", type: "media", span: 2 },
  { key: "lightLogo", label: "Light Logo", type: "media", span: 2 },
  { key: "favicon", label: "Favicon", type: "media", span: 2 },
];

export default function CompanyPage() {
  const [data, setData] = useState<CompanyProfile | null>(null);
  const [saving, setSaving] = useState(false);
  const { notify } = useToast();

  useEffect(() => {
    void adminFetch<{ data: CompanyProfile }>("/api/admin/singleton/company").then(
      (res) => setData(res.data)
    );
  }, []);

  if (!data) {
    return (
      <AdminShell title="Company Information" description="Loading…">
        <p className="text-sm text-slate-500">Loading…</p>
      </AdminShell>
    );
  }

  return (
    <AdminShell
      title="Company Information"
      description="Complete company profile. Changes sync to footer, contact, SEO, and structured data."
      actions={
        <button
          type="button"
          className="admin-btn admin-btn-primary"
          disabled={saving}
          onClick={async () => {
            setSaving(true);
            try {
              const res = await adminFetch<{ data: CompanyProfile }>(
                "/api/admin/singleton/company",
                { method: "PUT", body: JSON.stringify({ data }) }
              );
              setData(res.data);
              notify("success", "Company profile saved");
            } catch (e) {
              notify("error", e instanceof Error ? e.message : "Save failed");
            } finally {
              setSaving(false);
            }
          }}
        >
          {saving ? "Saving…" : "Save Profile"}
        </button>
      }
    >
      <div className="admin-card p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map((field) => {
            const value = String(data[field.key] ?? "");
            if (field.type === "media") {
              return (
                <div
                  key={field.key}
                  className={field.span === 2 ? "sm:col-span-2" : undefined}
                >
                  <MediaField
                    label={field.label}
                    value={value}
                    onChange={(url) => setData({ ...data, [field.key]: url })}
                    accept="image"
                  />
                </div>
              );
            }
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
