"use client";

import { AdminShell } from "@/components/admin/AdminShell";
import { Field, TextInput } from "@/components/admin/Field";
import { SeoFieldsEditor } from "@/components/admin/SeoFieldsEditor";
import { useSingleton } from "@/components/admin/useAdminApi";
import { useToast } from "@/components/admin/Toast";
import type { SeoDefaults } from "@/cms/types";
import { emptySeo } from "@/cms/types";

export default function Page() {
  const { data, setData, loading, saving, save, error } =
    useSingleton<SeoDefaults>("seo");
  const { notify } = useToast();

  if (loading || !data) {
    return (
      <AdminShell title="SEO Manager" description="Global SEO defaults.">
        <p className="text-sm text-slate-500">Loading…</p>
      </AdminShell>
    );
  }

  const merged = {
    ...emptySeo(),
    ...data,
    metaTitle: data.metaTitle || data.siteTitle,
    metaDescription: data.metaDescription || data.defaultDescription,
  };

  return (
    <AdminShell
      title="SEO Manager"
      description="Meta defaults, Open Graph, Twitter cards, schema, robots, and live preview."
      actions={
        <button
          type="button"
          className="admin-btn admin-btn-primary"
          disabled={saving}
          onClick={async () => {
            try {
              await save({
                ...merged,
                defaultDescription: merged.metaDescription,
                siteTitle: merged.siteTitle || merged.metaTitle,
              });
              notify("success", "SEO settings saved");
            } catch (e) {
              notify("error", "Save failed", e instanceof Error ? e.message : "");
            }
          }}
        >
          {saving ? "Saving…" : "Save SEO"}
        </button>
      }
    >
      {error ? <p className="mb-4 text-sm text-red-600">{error}</p> : null}
      <div className="admin-card mb-5 grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
        <Field label="Site title">
          <TextInput
            value={merged.siteTitle || ""}
            onChange={(e) => setData({ ...merged, siteTitle: e.target.value })}
          />
        </Field>
        <Field label="Title template">
          <TextInput
            value={merged.titleTemplate || ""}
            onChange={(e) =>
              setData({ ...merged, titleTemplate: e.target.value })
            }
          />
        </Field>
        <Field label="Twitter handle">
          <TextInput
            value={merged.twitterHandle || ""}
            onChange={(e) =>
              setData({ ...merged, twitterHandle: e.target.value })
            }
          />
        </Field>
      </div>
      <div className="admin-card p-5 sm:p-6">
        <SeoFieldsEditor
          value={merged}
          onChange={(seo) => setData({ ...merged, ...seo })}
        />
      </div>
    </AdminShell>
  );
}
