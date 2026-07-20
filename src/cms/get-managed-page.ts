import { getPage, type PageDefinition, type PageKey } from "@/data/pages";
import type { Locale } from "@/i18n/config";
import { readDatabase } from "@/cms/store";

const COLLECTION_ROOTS = [
  "products",
  "solutions",
  "services",
  "industries",
] as const;

/** Merge Admin CMS fields onto static page definitions. */
export async function getManagedPage(
  key: PageKey,
  locale: Locale = "en"
): Promise<PageDefinition> {
  const base = getPage(key, locale);
  const db = await readDatabase();

  if (key === "about") {
    return {
      ...base,
      eyebrow: db.about.eyebrow || base.eyebrow,
      title: db.about.title || base.title,
      description: db.about.description || base.description,
      image: db.about.image || base.image,
      metaTitle: db.about.metaTitle || base.metaTitle,
      metaDescription: db.about.metaDescription || base.metaDescription,
    };
  }

  if (key === "contact") {
    const contact = db.contact;
    const company = db.company;
    const extras = [
      (contact.email || company.email) &&
        `Email: ${contact.email || company.email}`,
      (contact.phone || company.phone) &&
        `Phone: ${contact.phone || company.phone}`,
      (contact.supportEmail || company.supportEmail) &&
        `Support: ${contact.supportEmail || company.supportEmail}`,
      (contact.hours || company.businessHours) &&
        (contact.hours || company.businessHours),
      (contact.headOfficeAddress ||
        contact.address ||
        company.headOfficeAddress) &&
        (contact.headOfficeAddress ||
          contact.address ||
          company.headOfficeAddress),
    ]
      .filter(Boolean)
      .join(" · ");

    return {
      ...base,
      description: extras
        ? `${base.description} ${extras}`
        : base.description,
    };
  }

  const [root, slug] = key.split("/") as [string, string | undefined];
  if (
    slug &&
    (COLLECTION_ROOTS as readonly string[]).includes(root)
  ) {
    const list = db[root as (typeof COLLECTION_ROOTS)[number]];
    const item = list.find((entry) => entry.slug === slug);
    if (item) {
      return {
        ...base,
        title: item.title,
        description: item.description,
        image: item.image || base.image,
        eyebrow: item.eyebrow || item.title,
        metaTitle: item.metaTitle || item.title,
        metaDescription: item.metaDescription || item.description,
      };
    }
  }

  return base;
}
