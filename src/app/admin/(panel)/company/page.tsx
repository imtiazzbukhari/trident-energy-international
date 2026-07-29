"use client";

import { useEffect, useState } from "react";
import type { CompanyProfile } from "@/cms/types";
import { AdminShell } from "@/components/admin/AdminShell";
import { Field, TextArea, TextInput } from "@/components/admin/Field";
import { MediaField } from "@/components/admin/MediaPicker";
import { adminFetch } from "@/components/admin/useAdminApi";
import { useToast } from "@/components/admin/Toast";
import {
  WEBSITE_PDF_BLOB_PATHNAME,
  WEBSITE_PDF_MISSING_MESSAGE,
  WEBSITE_PDF_NAME,
  getWebsitePdfPublicUrl,
} from "@/lib/website-pdf-constants";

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
  const [pdfBusy, setPdfBusy] = useState<
    "download" | "generate" | "upload" | null
  >(null);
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

  const downloadWebsitePdf = async () => {
    setPdfBusy("download");
    try {
      const hosted = getWebsitePdfPublicUrl();
      if (hosted) {
        window.open(hosted, "_blank", "noopener,noreferrer");
        notify("success", "Website PDF download started");
        return;
      }

      const res = await fetch("/api/admin/pdf/website", {
        method: "GET",
        credentials: "include",
        redirect: "manual",
      });

      if (res.status >= 300 && res.status < 400) {
        const loc = res.headers.get("Location");
        if (loc) {
          window.open(loc, "_blank", "noopener,noreferrer");
          notify("success", "Website PDF download started");
          return;
        }
      }

      if (res.ok) {
        downloadBlob(await res.blob(), WEBSITE_PDF_NAME);
        notify("success", "Website PDF downloaded");
        return;
      }

      const err = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;
      notify("error", err?.error || WEBSITE_PDF_MISSING_MESSAGE);
    } catch (e) {
      notify("error", e instanceof Error ? e.message : "Download failed");
    } finally {
      setPdfBusy(null);
    }
  };

  const generateWebsitePdf = async () => {
    setPdfBusy("generate");
    try {
      const res = await fetch("/api/admin/pdf/website", {
        method: "POST",
        credentials: "include",
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(err?.error || `Generate failed (${res.status})`);
      }
      downloadBlob(await res.blob(), WEBSITE_PDF_NAME);
      notify("success", "Website PDF generated (exact Chrome desktop clone)");
    } catch (e) {
      notify("error", e instanceof Error ? e.message : "Generate failed");
    } finally {
      setPdfBusy(null);
    }
  };

  const uploadWebsitePdf = async (file: File | null) => {
    if (!file) return;
    setPdfBusy("upload");
    try {
      const { upload } = await import("@vercel/blob/client");
      const blob = await upload(WEBSITE_PDF_BLOB_PATHNAME, file, {
        access: "public",
        contentType: "application/pdf",
        handleUploadUrl: "/api/admin/pdf/website/upload",
      });
      if (blob.url) {
        await fetch("/api/admin/pdf/website/register", {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: blob.url }),
        });
      }
      notify("success", "Website PDF uploaded — Download is ready");
      if (blob.url) {
        window.open(blob.url, "_blank", "noopener,noreferrer");
      }
    } catch (e) {
      notify("error", e instanceof Error ? e.message : "Upload failed");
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
              Website PDF
            </p>
            <h2 className="mt-1 text-base font-semibold text-slate-900">
              Exact website clone (Chrome desktop)
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-500">
              Crawls every public page and prints a visual clone at 1920px — same
              layout, fonts, colors, and sections as the live site. File:{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[0.75rem]">
                {WEBSITE_PDF_NAME}
              </code>
            </p>
            <p className="mt-2 text-xs text-slate-400">
              Generate locally with <code>npm run website-pdf</code>, then upload
              here (or <code>npm run website-pdf:upload</code>).
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="admin-btn admin-btn-ghost"
              disabled={pdfBusy !== null}
              onClick={() => void downloadWebsitePdf()}
            >
              {pdfBusy === "download" ? "Downloading…" : "Download Website PDF"}
            </button>
            <label className="admin-btn admin-btn-primary cursor-pointer">
              {pdfBusy === "upload" ? "Uploading…" : "Upload Website PDF"}
              <input
                type="file"
                accept="application/pdf,.pdf"
                className="hidden"
                disabled={pdfBusy !== null}
                onChange={(e) => {
                  const file = e.target.files?.[0] || null;
                  e.target.value = "";
                  void uploadWebsitePdf(file);
                }}
              />
            </label>
            <button
              type="button"
              className="admin-btn admin-btn-ghost"
              disabled={pdfBusy !== null}
              onClick={() => void generateWebsitePdf()}
            >
              {pdfBusy === "generate" ? "Generating…" : "Generate (local only)"}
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
