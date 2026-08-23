"use client";

import type { SeoFields } from "@/cms/types";
import { Field, TextArea, TextInput } from "./Field";
import { MediaField } from "./MediaPicker";

function scoreSeo(seo: SeoFields) {
  let score = 0;
  if (seo.metaTitle && seo.metaTitle.length >= 30 && seo.metaTitle.length <= 60)
    score += 25;
  else if (seo.metaTitle) score += 12;
  if (
    seo.metaDescription &&
    seo.metaDescription.length >= 120 &&
    seo.metaDescription.length <= 160
  )
    score += 25;
  else if (seo.metaDescription) score += 12;
  if (seo.ogImage) score += 15;
  if (seo.canonicalUrl) score += 10;
  if (seo.keywords) score += 10;
  if (seo.robotsIndex) score += 5;
  if (seo.sitemapInclude) score += 5;
  if (seo.schemaJson) score += 5;
  return Math.min(100, score);
}

export function SeoFieldsEditor({
  value,
  onChange,
}: {
  value: SeoFields;
  onChange: (next: SeoFields) => void;
}) {
  const set = <K extends keyof SeoFields>(key: K, v: SeoFields[K]) =>
    onChange({ ...value, [key]: v });

  const titleLen = value.metaTitle?.length || 0;
  const descLen = value.metaDescription?.length || 0;
  const seoScore = scoreSeo(value);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
        <div>
          <p className="text-xs font-bold tracking-wide text-slate-500 uppercase">
            SEO Score
          </p>
          <p className="text-2xl font-semibold text-slate-900">{seoScore}/100</p>
        </div>
        <div className="h-2 w-40 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#15be40] to-[#0096ff]"
            style={{ width: `${seoScore}%` }}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label={`Meta title (${titleLen}/60)`}
          hint="Aim for 30-60 characters"
          className="sm:col-span-2"
        >
          <TextInput
            value={value.metaTitle}
            onChange={(e) => set("metaTitle", e.target.value)}
          />
        </Field>
        <Field
          label={`Meta description (${descLen}/160)`}
          hint="Aim for 120-160 characters"
          className="sm:col-span-2"
        >
          <TextArea
            value={value.metaDescription}
            onChange={(e) => set("metaDescription", e.target.value)}
          />
        </Field>
        <Field label="Keywords" className="sm:col-span-2">
          <TextInput
            value={value.keywords}
            onChange={(e) => set("keywords", e.target.value)}
            placeholder="ups, battery storage, critical power"
          />
        </Field>
        <Field label="Canonical URL" className="sm:col-span-2">
          <TextInput
            value={value.canonicalUrl}
            onChange={(e) => set("canonicalUrl", e.target.value)}
          />
        </Field>
        <Field label="OG title">
          <TextInput
            value={value.ogTitle}
            onChange={(e) => set("ogTitle", e.target.value)}
          />
        </Field>
        <Field label="Twitter title">
          <TextInput
            value={value.twitterTitle}
            onChange={(e) => set("twitterTitle", e.target.value)}
          />
        </Field>
        <div className="sm:col-span-2">
          <MediaField
            label="OG / Social image"
            value={value.ogImage}
            onChange={(url) =>
              onChange({
                ...value,
                ogImage: url,
                twitterImage: value.twitterImage || url,
              })
            }
          />
        </div>
        <Field label="Schema JSON-LD" className="sm:col-span-2">
          <TextArea
            value={value.schemaJson}
            onChange={(e) => set("schemaJson", e.target.value)}
            placeholder='{"@context":"https://schema.org","@type":"Organization"}'
          />
        </Field>
        <label className="inline-flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={value.robotsIndex}
            onChange={(e) => set("robotsIndex", e.target.checked)}
          />
          Allow indexing (robots)
        </label>
        <label className="inline-flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={value.sitemapInclude}
            onChange={(e) => set("sitemapInclude", e.target.checked)}
          />
          Include in sitemap
        </label>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <p className="mb-2 text-xs font-bold tracking-wide text-slate-500 uppercase">
          Google preview
        </p>
        <p className="truncate text-xl text-[#1a0dab]">
          {value.metaTitle || "Page title"}
        </p>
        <p className="truncate text-sm text-[#006621]">
          {value.canonicalUrl || "https://tridentenergyinternational.com/page"}
        </p>
        <p className="mt-1 text-sm leading-snug text-[#545454]">
          {value.metaDescription || "Meta description will appear here."}
        </p>
      </div>
    </div>
  );
}
