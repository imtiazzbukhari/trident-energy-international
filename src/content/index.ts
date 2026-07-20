/**
 * Public content facade - backed by the Admin CMS store.
 * Page components should import from here (or @/cms/public) instead of hardcoding.
 */

export {
  getCmsHero,
  getCmsAbout,
  getCmsContact,
  getCmsFooter,
  getCmsSocial,
  getCmsSeo,
  getCmsSettings,
  getCmsProducts,
  getCmsSolutions,
  getCmsServices,
  getCmsIndustries,
  getCmsCollectionItem,
} from "@/cms/public";

export { getManagedPage } from "@/cms/get-managed-page";
export { readDatabase } from "@/cms/store";
export type { CmsDatabase, CollectionItem, HeroContent } from "@/cms/types";

/** Legacy static fallbacks still used where CMS has not replaced deep page bodies. */
export {
  navigation,
  footerColumns,
  legalLinks,
  industries,
  featureCards,
  contactCards,
  performanceMetrics,
} from "@/data/sitemap";

export { pages, getPage, type PageKey, type PageDefinition } from "@/data/pages";

export { siteConfig } from "@/lib/site";
