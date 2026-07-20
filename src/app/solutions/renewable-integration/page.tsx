import type { Metadata } from "next";
import { interiorMetadata } from "@/lib/page-meta";
import { InteriorPage } from "@/components/layout/InteriorPage";
import { getManagedPage } from "@/cms/get-managed-page";
import { getLocale } from "@/i18n/get-locale";
import { getMessages } from "@/i18n/messages";

export async function generateMetadata(): Promise<Metadata> {
  return interiorMetadata("solutions/renewable-integration");
}

export default async function Page() {
  const locale = await getLocale();
  const page = await getManagedPage("solutions/renewable-integration", locale);
  const t = getMessages(locale);
  const { metaTitle: _metaTitle, metaDescription: _metaDescription, ...content } = page;
  void _metaTitle;
  void _metaDescription;

  return (
    <InteriorPage
      {...content}
      labels={{
        learnMore: t.interior.learnMore,
        exploreProducts: t.interior.exploreProducts,
        getServiceSupport: t.common.getServiceSupport,
        findSalesChannel: t.common.findSalesChannel,
        discoverMore: t.interior.discoverMore,
      }}
    />
  );
}
