import type { MetadataRoute } from "next";
import { pages, type PageKey } from "@/data/pages";
import { industryPartners } from "@/data/partners";
import { absoluteUrl } from "@/lib/seo";

const STATIC: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[0]["changeFrequency"] }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/partners", priority: 0.85, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const keys = Object.keys(pages) as PageKey[];

  const pageEntries = keys.map((key) => ({
    url: absoluteUrl(`/${key}`),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: key.includes("/") ? 0.7 : 0.85,
  }));

  const partnerEntries = industryPartners.map((p) => ({
    url: absoluteUrl(`/partners/${p.slug}`),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const entries = [
    ...STATIC.map((s) => ({
      url: absoluteUrl(s.path),
      lastModified: now,
      changeFrequency: s.changeFrequency,
      priority: s.priority,
    })),
    ...pageEntries,
    ...partnerEntries,
  ];

  const seen = new Set<string>();
  return entries.filter((entry) => {
    if (seen.has(entry.url) || entry.url.includes("vercel.app")) return false;
    seen.add(entry.url);
    return true;
  });
}
