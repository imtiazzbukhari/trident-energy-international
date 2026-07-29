"use client";

import { useEffect, useState } from "react";
import type { CompanyProfile } from "@/cms/types";
import { AdminShell } from "@/components/admin/AdminShell";
import { Field, TextArea, TextInput } from "@/components/admin/Field";
import { MediaField } from "@/components/admin/MediaPicker";
import { adminFetch } from "@/components/admin/useAdminApi";
import { useToast } from "@/components/admin/Toast";
import {
  COMPANY_PROFILE_PDF_NAME,
  COMPANY_PROFILE_PDF_PATH,
} from "@/lib/company-profile-constants";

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
  const [pdfBusy, setPdfBusy] = useState<"download" | "regen" | null>(null);
  const { notify } = useToast();

  useEffect(() => {
    void adminFetch<{ data: CompanyProfile }>("/api/admin/singleton/company").then(
      (res) => setData(res.data)
    );
  }, []);

  const downloadBlob = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const downloadExisting = async () => {
    setPdfBusy("download");
    try {
      const res = await fetch("/api/admin/pdf/company-profile", {
        method: "GET",
        credentials: "include",
      });
      if (res.ok) {
        downloadBlob(await res.blob(), COMPANY_PROFILE_PDF_NAME);
        notify("success", "Company profile PDF downloaded");
        return;
      }
      // Fallback to static public file
      window.open(COMPANY_PROFILE_PDF_PATH, "_blank");
    } catch (e) {
      notify("error", e instanceof Error ? e.message : "Download failed");
    } finally {
      setPdfBusy(null);
    }
  };

  const regeneratePdf = async () => {
    setPdfBusy("regen");
    try {
      const res = await fetch("/api/admin/pdf/company-profile", {
        method: "POST",
        credentials: "include",
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(err?.error || `Regenerate failed (${res.status})`);
      }
      downloadBlob(await res.blob(), COMPANY_PROFILE_PDF_NAME);
      notify(
        "success",
        "Company profile PDF regenerated from live website content"
      );
    } catch (e) {
      notify("error", e instanceof Error ? e.message : "Regenerate failed");
    } finally {
      setPdfBusy(null);
    }
  };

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
      <div className="admin-card mb-5 p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-xl">
            <p className="text-[0.65rem] font-bold tracking-[0.14em] text-slate-400 uppercase">
              Company profile PDF
            </p>
            <h2 className="mt-1 text-base font-semibold text-slate-900">
              Trident Energy International Company Profile
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-500">
              Generate a premium A4 brochure from live site content (about,
              offerings, partners, contact). File:{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[0.75rem]">
                {COMPANY_PROFILE_PDF_NAME}
              </code>
            </p>
            <p className="mt-2 text-xs text-slate-400">
              CLI: <code>npm run pdf</code> · Preview:{" "}
              <a
                href="/print/company-profile"
                target="_blank"
                rel="noreferrer"
                className="text-sky-600 underline"
              >
                /print/company-profile
              </a>
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="admin-btn admin-btn-ghost"
              disabled={pdfBusy !== null}
              onClick={() => void downloadExisting()}
            >
              {pdfBusy === "download" ? "Downloading…" : "Download PDF"}
            </button>
            <button
              type="button"
              className="admin-btn admin-btn-primary"
              disabled={pdfBusy !== null}
              onClick={() => void regeneratePdf()}
            >
              {pdfBusy === "regen" ? "Generating…" : "Regenerate PDF"}
            </button>
          </div>
        </div>
      </div>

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
