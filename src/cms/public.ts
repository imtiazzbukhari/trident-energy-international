import { readDatabase } from "@/cms/store";
import {
  resolveIntegrations,
  resolveSmtp,
  resolveWhatsApp,
} from "@/cms/env-overrides";
import type {
  AboutContent,
  CollectionItem,
  CompanyProfile,
  ContactInfo,
  FooterContent,
  HeroContent,
  HomepageSection,
  IntegrationsConfig,
  SeoDefaults,
  SocialLinks,
  GlobalSettings,
  SmtpConfig,
  WhatsAppConfig,
} from "@/cms/types";

export async function getCmsHero(): Promise<HeroContent> {
  const db = await readDatabase();
  return db.hero;
}

export async function getCmsAbout(): Promise<AboutContent> {
  const db = await readDatabase();
  return db.about;
}

export async function getCmsContact(): Promise<ContactInfo> {
  const db = await readDatabase();
  return db.contact;
}

export async function getCmsFooter(): Promise<FooterContent> {
  const db = await readDatabase();
  return db.footer;
}

export async function getCmsSocial(): Promise<SocialLinks> {
  const db = await readDatabase();
  return db.social;
}

export async function getCmsSeo(): Promise<SeoDefaults> {
  const db = await readDatabase();
  return db.seo;
}

export async function getCmsSettings(): Promise<GlobalSettings> {
  const db = await readDatabase();
  return db.settings;
}

export async function getCmsIntegrations(): Promise<IntegrationsConfig> {
  const db = await readDatabase();
  return resolveIntegrations(db.integrations);
}

export async function getCmsSmtp(): Promise<SmtpConfig> {
  const db = await readDatabase();
  return resolveSmtp(db.smtp);
}

export async function getCmsWhatsApp(): Promise<WhatsAppConfig> {
  const db = await readDatabase();
  return resolveWhatsApp(db.whatsapp);
}

export async function getCmsCompany(): Promise<CompanyProfile> {
  const db = await readDatabase();
  return db.company;
}

export async function getPublicShell() {
  const db = await readDatabase();
  return {
    footer: db.footer,
    social: db.social,
    seo: db.seo,
    integrations: resolveIntegrations(db.integrations),
    whatsapp: resolveWhatsApp(db.whatsapp),
    company: db.company,
    contact: db.contact,
  };
}

export async function getHomePayload(): Promise<{
  hero: HeroContent;
  industries: CollectionItem[];
  homepage: HomepageSection[];
}> {
  const db = await readDatabase();
  return {
    hero: db.hero,
    industries: db.industries.filter(isLive),
    homepage: db.homepage,
  };
}

export async function getCmsProducts(): Promise<CollectionItem[]> {
  const db = await readDatabase();
  return db.products.filter((i) => i.status === "published");
}

export async function getCmsSolutions(): Promise<CollectionItem[]> {
  const db = await readDatabase();
  return db.solutions.filter((i) => i.status === "published");
}

export async function getCmsServices(): Promise<CollectionItem[]> {
  const db = await readDatabase();
  return db.services.filter((i) => i.status === "published");
}

function isLive(item: {
  status: string;
  publishAt?: string;
  unpublishAt?: string;
}) {
  if (item.status !== "published") return false;
  const now = Date.now();
  if (item.publishAt && new Date(item.publishAt).getTime() > now) return false;
  if (item.unpublishAt && new Date(item.unpublishAt).getTime() < now) return false;
  return true;
}

export async function getCmsIndustries(): Promise<CollectionItem[]> {
  const db = await readDatabase();
  return db.industries.filter(isLive);
}

export async function getCmsCollectionItem(
  collection: "products" | "solutions" | "services" | "industries",
  slug: string
) {
  const db = await readDatabase();
  return (
    db[collection].find((i) => i.slug === slug && i.status === "published") ||
    null
  );
}
