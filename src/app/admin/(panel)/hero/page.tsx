"use client";

import { AdminShell } from "@/components/admin/AdminShell";
import { Field, TextInput, TextArea } from "@/components/admin/Field";
import { MediaField } from "@/components/admin/MediaPicker";
import { useSingleton } from "@/components/admin/useAdminApi";
import { useToast } from "@/components/admin/Toast";
import type { HeroContent } from "@/cms/types";

export default function Page() {
  const { data, setData, loading, saving, save, error } = useSingleton<HeroContent>("hero");
  const { notify } = useToast();

  if (loading || !data) {
    return (
      <AdminShell title="Hero Management" description="Homepage hero content and media.">
        <p className="text-sm text-slate-500">Loading…</p>
      </AdminShell>
    );
  }

  return (
    <AdminShell
      title="Hero Management"
      description="Control the homepage hero headline, media, and call to action."
      actions={
        <button
          type="button"
          className="admin-btn admin-btn-primary"
          disabled={saving}
          onClick={async () => {
            try {
              await save(data);
              notify("success", "Hero saved");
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
      <div className="admin-card grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
        <Field label="Kicker"><TextInput value={data.kicker} onChange={(e) => setData({ ...data, kicker: e.target.value })} /></Field>
        <Field label="CTA label"><TextInput value={data.ctaLabel} onChange={(e) => setData({ ...data, ctaLabel: e.target.value })} /></Field>
        <Field label="Headline" className="sm:col-span-2"><TextInput value={data.title} onChange={(e) => setData({ ...data, title: e.target.value })} /></Field>
        <Field label="Supporting text" className="sm:col-span-2"><TextArea value={data.subtitle} onChange={(e) => setData({ ...data, subtitle: e.target.value })} /></Field>
        <Field label="CTA link"><TextInput value={data.ctaHref} onChange={(e) => setData({ ...data, ctaHref: e.target.value })} /></Field>
        <div className="sm:col-span-2">
          <MediaField label="Poster image" value={data.posterImage} onChange={(url) => setData({ ...data, posterImage: url })} />
        </div>
        <div className="sm:col-span-2">
          <MediaField label="Hero video" value={data.videoUrl} accept="video" onChange={(url) => setData({ ...data, videoUrl: url })} />
        </div>
      </div>
    </AdminShell>
  );
}
