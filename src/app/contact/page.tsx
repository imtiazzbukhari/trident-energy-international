import type { Metadata } from "next";
import { InteriorPage } from "@/components/layout/InteriorPage";
import { ContactForm } from "@/components/forms/ContactForm";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { getManagedPage } from "@/cms/get-managed-page";
import { getLocale } from "@/i18n/get-locale";
import { getMessages } from "@/i18n/messages";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const page = await getManagedPage("contact", locale);
  return buildPageMetadata(page, "/contact");
}

export default async function Page() {
  const locale = await getLocale();
  const page = await getManagedPage("contact", locale);
  const t = getMessages(locale);
  const { metaTitle: _metaTitle, metaDescription: _metaDescription, ...content } = page;
  void _metaTitle;
  void _metaDescription;

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: page.title, path: "/contact" },
        ]}
      />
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
      <ContactForm />
    </>
  );
}
