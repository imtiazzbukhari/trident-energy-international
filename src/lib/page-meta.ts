import type { Metadata } from "next";
import type { PageKey } from "@/data/pages";
import { getManagedPage } from "@/cms/get-managed-page";
import { getLocale } from "@/i18n/get-locale";
import { buildPageMetadata } from "@/lib/seo";

/** Shared metadata builder for all InteriorPage routes. */
export async function interiorMetadata(key: PageKey): Promise<Metadata> {
  const locale = await getLocale();
  const page = await getManagedPage(key, locale);
  const path = `/${key}`;
  return buildPageMetadata(page, path);
}
