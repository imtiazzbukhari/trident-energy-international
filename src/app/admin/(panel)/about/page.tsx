"use client";

import { AdminShell } from "@/components/admin/AdminShell";
import { Field, TextInput, Select } from "@/components/admin/Field";
import { MediaField } from "@/components/admin/MediaPicker";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { SeoFieldsEditor } from "@/components/admin/SeoFieldsEditor";
import { useSingleton } from "@/components/admin/useAdminApi";
import { useToast } from "@/components/admin/Toast";
import type { AboutContent } from "@/cms/types";
import { emptySeo } from "@/cms/types";

export default function Page() {
  const { data, setData, loading, saving, save, error } =
    useSingleton<AboutContent>("about");
  const { notify } = useToast();

  if (loading || !data) {
    return (
      <AdminShell title="About Management" description="Edit About page content.">
        <p className="text-sm text-slate-500">Loading…</p>
      </AdminShell>
    );
  }

  const merged = { ...emptySeo(), ...data };

  return (
    <AdminShell
      title="About Management"
      description="Edit the About page content and SEO fields."
      actions={
        <button
          type="button"
          className="admin-btn admin-btn-primary"
          disabled={saving}
          onClick={async () => {
            try {
              await save(merged);
              notify("success", "About page saved");
            } catch (e) {
              notify("error", "Save failed", e instanceof Error ? e.message : "");
            }
          }}
        >
          {saving ? "Saving…" : "Save changes"}
        </button>
      }
    >
      {error ? <p className="mb-4 text-sm text-red-600">{error}</p> : null}
      <div className="admin-card mb-5 grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
        <Field label="Eyebrow">
          <TextInput
            value={merged.eyebrow}
            onChange={(e) => setData({ ...merged, eyebrow: e.target.value })}
          />
        </Field>
        <Field label="Status">
          <Select
            value={merged.status || "published"}
            onChange={(e) =>
              setData({
                ...merged,
                status: e.target.value as AboutContent["status"],
              })
            }
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </Select>
        </Field>
        <Field label="Title" className="sm:col-span-2">
          <TextInput
            value={merged.title}
            onChange={(e) => setData({ ...merged, title: e.target.value })}
          />
        </Field>
        <Field label="Short description" className="sm:col-span-2">
          <TextInput
            value={merged.description}
            onChange={(e) => setData({ ...merged, description: e.target.value })}
          />
        </Field>
        <div className="sm:col-span-2">
          <MediaField
            label="Image"
            value={merged.image}
            onChange={(url) => setData({ ...merged, image: url })}
          />
        </div>
        <div className="sm:col-span-2">
          <label className="admin-label">Body</label>
          <RichTextEditor
            value={merged.body || ""}
            onChange={(html) => setData({ ...merged, body: html })}
          />
        </div>
      </div>
      <div className="admin-card p-5 sm:p-6">
        <h2 className="mb-4 text-lg font-semibold">SEO</h2>
        <SeoFieldsEditor
          value={merged}
          onChange={(seo) => setData({ ...merged, ...seo })}
        />
      </div>
    </AdminShell>
  );
}
