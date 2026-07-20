import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { readDatabase } from "@/cms/store";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const db = await readDatabase();
  const allowIndex = db.seo?.robotsIndex !== false;

  return {
    rules: [
      {
        userAgent: "*",
        allow: allowIndex ? "/" : undefined,
        disallow: allowIndex
          ? ["/api/", "/admin/", "/offline"]
          : ["/", "/api/", "/admin/"],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: absoluteUrl("/"),
  };
}
