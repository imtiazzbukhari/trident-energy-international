import { hashSync } from "bcryptjs";
import type {
  CmsDatabase,
  CollectionItem,
  FormSubmission,
  SeoFields,
} from "./types";
import { emptySeo } from "./types";
import { createDefaultDatabase } from "./defaults";
import {
  createDefaultCompany,
  createDefaultContact,
  createDefaultIntegrations,
  createDefaultSmtp,
  createDefaultWhatsApp,
  normalizeSocial,
} from "./enterprise";

function ensureSeo(partial?: Partial<SeoFields>): SeoFields {
  return { ...emptySeo(), ...partial };
}

function upgradeItem(item: Record<string, unknown>): CollectionItem {
  const title = String(item.title || "Untitled");
  const description = String(item.description || "");
  const image = String(item.image || "/images/hero-datacenter.png");
  const slug = String(item.slug || "item");
  const ts = String(item.updatedAt || item.createdAt || new Date().toISOString());

  return {
    id: String(item.id || crypto.randomUUID()),
    title,
    slug,
    description,
    body: String(item.body || `<p>${description}</p>`),
    image,
    href: String(item.href || ""),
    eyebrow: item.eyebrow ? String(item.eyebrow) : title,
    status:
      item.status === "draft" || item.status === "archived"
        ? item.status
        : "published",
    publishAt: item.publishAt ? String(item.publishAt) : undefined,
    unpublishAt: item.unpublishAt ? String(item.unpublishAt) : undefined,
    updatedBy: item.updatedBy ? String(item.updatedBy) : undefined,
    ...emptySeo(),
    metaTitle: String(item.metaTitle || title),
    metaDescription: String(item.metaDescription || description),
    keywords: String(item.keywords || ""),
    canonicalUrl: String(item.canonicalUrl || ""),
    ogTitle: String(item.ogTitle || item.metaTitle || title),
    ogDescription: String(item.ogDescription || item.metaDescription || description),
    ogImage: String(item.ogImage || image),
    twitterTitle: String(item.twitterTitle || item.metaTitle || title),
    twitterDescription: String(
      item.twitterDescription || item.metaDescription || description
    ),
    twitterImage: String(item.twitterImage || item.ogImage || image),
    schemaJson: String(item.schemaJson || ""),
    robotsIndex: item.robotsIndex !== false,
    sitemapInclude: item.sitemapInclude !== false,
    createdAt: String(item.createdAt || ts),
    updatedAt: ts,
  };
}

const trustedBySection = () => ({
  id: "hs-trusted",
  key: "trustedBy",
  label: "Trusted By Industry Leaders",
  enabled: true,
});

const defaultHomepage = () => [
  { id: "hs-hero", key: "hero", label: "Hero", enabled: true },
  { id: "hs-stats", key: "stats", label: "Financial Results", enabled: false },
  { id: "hs-industries", key: "industries", label: "Industries", enabled: true },
  { id: "hs-tech", key: "techLeader", label: "Capabilities", enabled: true },
  { id: "hs-people", key: "people", label: "People & Culture", enabled: true },
  { id: "hs-news", key: "news", label: "Latest News", enabled: false },
  {
    id: "hs-technology",
    key: "technology",
    label: "Technology Banner",
    enabled: false,
  },
  trustedBySection(),
  { id: "hs-contact", key: "contact", label: "Get In Touch", enabled: true },
];

function ensureTrustedByHomepage(
  homepage: { id: string; key: string; label: string; enabled: boolean }[]
) {
  if (homepage.some((s) => s.key === "trustedBy")) return homepage;
  const section = trustedBySection();
  const techIdx = homepage.findIndex((s) => s.key === "technology");
  if (techIdx >= 0) {
    const next = [...homepage];
    next.splice(techIdx + 1, 0, section);
    return next;
  }
  const contactIdx = homepage.findIndex((s) => s.key === "contact");
  if (contactIdx >= 0) {
    const next = [...homepage];
    next.splice(contactIdx, 0, section);
    return next;
  }
  return [...homepage, section];
}

export function migrateDatabase(raw: unknown): CmsDatabase {
  const base = createDefaultDatabase();
  if (!raw || typeof raw !== "object") return base;

  const input = raw as Partial<CmsDatabase> & Record<string, unknown>;
  const collections = [
    "products",
    "solutions",
    "services",
    "industries",
    "projects",
    "partners",
    "careers",
    "resources",
  ] as const;

  const settings = { ...base.settings, ...(input.settings || {}) };
  settings.websitePdfUrl = String(
    (settings as { websitePdfUrl?: string }).websitePdfUrl || ""
  );
  const contactBase = createDefaultContact();
  const companyBase = createDefaultCompany();
  const integrationsIn = (input.integrations || {}) as Record<string, unknown>;
  const smtpIn = (input.smtp || {}) as Record<string, unknown>;
  const whatsappIn = (input.whatsapp || {}) as Record<string, unknown>;
  const companyIn = (input.company || {}) as Record<string, unknown>;

  const next: CmsDatabase = {
    ...base,
    version: 3,
    hero: { ...base.hero, ...(input.hero || {}) },
    about: {
      ...base.about,
      ...(input.about || {}),
      ...ensureSeo(input.about as Partial<SeoFields>),
      body: String((input.about as { body?: string })?.body || base.about.body),
      status:
        (input.about as { status?: string })?.status === "draft"
          ? "draft"
          : (input.about as { status?: string })?.status === "archived"
            ? "archived"
            : "published",
    },
    contact: {
      ...contactBase,
      ...(input.contact || {}),
      careersEmail: String(
        (input.contact as { careersEmail?: string })?.careersEmail ||
          contactBase.careersEmail
      ),
      salesPhone: String(
        (input.contact as { salesPhone?: string })?.salesPhone || ""
      ),
      supportPhone: String(
        (input.contact as { supportPhone?: string })?.supportPhone || ""
      ),
      emergencyPhone: String(
        (input.contact as { emergencyPhone?: string })?.emergencyPhone || ""
      ),
      emergencyContact: String(
        (input.contact as { emergencyContact?: string })?.emergencyContact || ""
      ),
      headOfficeAddress: String(
        (input.contact as { headOfficeAddress?: string })?.headOfficeAddress ||
          (input.contact as { address?: string })?.address ||
          ""
      ),
      officeLocations: String(
        (input.contact as { officeLocations?: string })?.officeLocations || ""
      ),
      supportHours: String(
        (input.contact as { supportHours?: string })?.supportHours ||
          (input.contact as { hours?: string })?.hours ||
          contactBase.supportHours
      ),
      googleMapsUrl: String(
        (input.contact as { googleMapsUrl?: string })?.googleMapsUrl || ""
      ),
      whatsapp: String(
        (input.contact as { whatsapp?: string })?.whatsapp ||
          contactBase.whatsapp
      ),
    },
    seo: {
      ...base.seo,
      ...(input.seo || {}),
      ...ensureSeo(input.seo as Partial<SeoFields>),
      siteTitle: String(
        (input.seo as { siteTitle?: string })?.siteTitle || base.seo.siteTitle
      ),
      titleTemplate: String(
        (input.seo as { titleTemplate?: string })?.titleTemplate ||
          base.seo.titleTemplate
      ),
      defaultDescription: String(
        (input.seo as { defaultDescription?: string })?.defaultDescription ||
          (input.seo as { metaDescription?: string })?.metaDescription ||
          base.seo.defaultDescription
      ),
      twitterHandle: String(
        (input.seo as { twitterHandle?: string })?.twitterHandle ||
          base.seo.twitterHandle
      ),
      ogImage: String(
        (input.seo as { ogImage?: string })?.ogImage || base.seo.ogImage
      ),
    },
    settings,
    social: normalizeSocial(input.social),
    integrations: (() => {
      const defaults = createDefaultIntegrations(
        String(settings.analyticsGaId || ""),
        String(settings.analyticsGtmId || "")
      );
      return {
        ...defaults,
        ...(typeof integrationsIn === "object" ? integrationsIn : {}),
        ga4: {
          ...defaults.ga4,
          ...((integrationsIn.ga4 as object) || {}),
          measurementId: String(
            (integrationsIn.ga4 as { measurementId?: string })?.measurementId ||
              settings.analyticsGaId ||
              ""
          ),
        },
        gtm: {
          ...defaults.gtm,
          ...((integrationsIn.gtm as object) || {}),
          containerId: String(
            (integrationsIn.gtm as { containerId?: string })?.containerId ||
              settings.analyticsGtmId ||
              ""
          ),
        },
        searchConsole: {
          ...defaults.searchConsole,
          ...((integrationsIn.searchConsole as object) || {}),
        },
        clarity: {
          ...defaults.clarity,
          ...((integrationsIn.clarity as object) || {}),
        },
        metaPixel: {
          ...defaults.metaPixel,
          ...((integrationsIn.metaPixel as object) || {}),
        },
        linkedinInsight: {
          ...defaults.linkedinInsight,
          ...((integrationsIn.linkedinInsight as object) || {}),
        },
        googleMaps: {
          ...defaults.googleMaps,
          ...((integrationsIn.googleMaps as object) || {}),
        },
        recaptcha: {
          ...defaults.recaptcha,
          ...((integrationsIn.recaptcha as object) || {}),
        },
        updatedAt: String(integrationsIn.updatedAt || new Date().toISOString()),
      };
    })(),
    smtp: {
      ...createDefaultSmtp(settings),
      ...smtpIn,
      host: String(smtpIn.host || settings.smtpHost || ""),
      port: String(smtpIn.port || settings.smtpPort || "587"),
      username: String(smtpIn.username || settings.smtpUser || ""),
      password: String(smtpIn.password || settings.smtpPass || ""),
      senderEmail: String(smtpIn.senderEmail || settings.smtpFrom || ""),
      adminEmail: String(smtpIn.adminEmail || settings.notifyEmail || ""),
      replyToEmail: String(
        smtpIn.replyToEmail || settings.notifyEmail || settings.smtpFrom || ""
      ),
      encryption:
        smtpIn.encryption === "ssl" ||
        smtpIn.encryption === "none" ||
        smtpIn.encryption === "tls"
          ? smtpIn.encryption
          : "tls",
      updatedAt: String(smtpIn.updatedAt || new Date().toISOString()),
    },
    whatsapp: {
      ...createDefaultWhatsApp(
        String(
          (input.contact as { whatsapp?: string })?.whatsapp ||
            (whatsappIn.businessNumber as string) ||
            ""
        )
      ),
      ...whatsappIn,
      departments: Array.isArray(whatsappIn.departments)
        ? whatsappIn.departments
        : createDefaultWhatsApp().departments,
      autoMessages: Array.isArray(whatsappIn.autoMessages)
        ? whatsappIn.autoMessages.map(String)
        : createDefaultWhatsApp().autoMessages,
      updatedAt: String(whatsappIn.updatedAt || new Date().toISOString()),
    },
    company: {
      ...companyBase,
      ...companyIn,
      companyName: String(
        companyIn.companyName || settings.siteName || companyBase.companyName
      ),
      companyLogo: String(
        companyIn.companyLogo || settings.logoUrl || companyBase.companyLogo
      ),
      favicon: String(
        companyIn.favicon || settings.faviconUrl || companyBase.favicon
      ),
      copyrightText: String(
        companyIn.copyrightText ||
          settings.copyright ||
          companyBase.copyrightText
      ),
      email: String(companyIn.email || contactBase.email),
      updatedAt: String(companyIn.updatedAt || new Date().toISOString()),
    },
    footer: { ...base.footer, ...(input.footer || {}) },
    homepage: ensureTrustedByHomepage(
      Array.isArray(input.homepage) && input.homepage.length
        ? input.homepage
        : defaultHomepage()
    ),
    media: Array.isArray(input.media)
      ? input.media.map((m) => ({
          id: m.id,
          name: m.name,
          url: m.url,
          mimeType: m.mimeType,
          size: m.size,
          alt: m.alt || m.name,
          caption: (m as { caption?: string }).caption || "",
          folder: (m as { folder?: string }).folder || "general",
          width: (m as { width?: number }).width,
          height: (m as { height?: number }).height,
          optimizedUrl: (m as { optimizedUrl?: string }).optimizedUrl,
          createdAt: m.createdAt,
          updatedAt: (m as { updatedAt?: string }).updatedAt || m.createdAt,
        }))
      : [],
    mediaFolders: Array.isArray(input.mediaFolders)
      ? input.mediaFolders
      : base.mediaFolders,
    revisions: Array.isArray(input.revisions) ? input.revisions : [],
    formSubmissions: Array.isArray(input.formSubmissions)
      ? input.formSubmissions.map((f) => normalizeForm(f as FormSubmission))
      : [],
    users: Array.isArray(input.users) && input.users.length ? input.users : base.users,
    loginHistory: Array.isArray(input.loginHistory) ? input.loginHistory : [],
    activity: Array.isArray(input.activity) ? input.activity : [],
    notifications: Array.isArray(input.notifications) ? input.notifications : [],
    analytics: input.analytics || base.analytics,
    passwordResets: Array.isArray(input.passwordResets)
      ? input.passwordResets
      : [],
    products: base.products,
    solutions: base.solutions,
    services: base.services,
    industries: base.industries,
    projects: base.projects,
    partners: base.partners,
    careers: base.careers,
    resources: base.resources,
  };

  for (const key of collections) {
    const list = Array.isArray(input[key])
      ? (input[key] as unknown as Record<string, unknown>[])
      : [];
    const source = list.length
      ? list
      : (base[key] as unknown as Record<string, unknown>[]);
    const mapped = source.map((item) => {
      const upgraded = upgradeItem(item);
      const withHref = {
        ...upgraded,
        href: upgraded.href || `/${key}/${upgraded.slug}`,
      };

      if (key === "projects") {
        return {
          ...withHref,
          client: String((item as { client?: string }).client || ""),
          location: String((item as { location?: string }).location || ""),
          year: String((item as { year?: string }).year || ""),
          outcome: String((item as { outcome?: string }).outcome || ""),
        };
      }
      if (key === "partners") {
        return {
          ...withHref,
          website: String((item as { website?: string }).website || ""),
          logo: String((item as { logo?: string }).logo || withHref.image),
        };
      }
      if (key === "careers") {
        return {
          ...withHref,
          location: String((item as { location?: string }).location || ""),
          department: String((item as { department?: string }).department || ""),
          type: String((item as { type?: string }).type || "Full-time"),
          applyUrl: String((item as { applyUrl?: string }).applyUrl || "/contact"),
        };
      }
      if (key === "resources") {
        return {
          ...withHref,
          category: String((item as { category?: string }).category || "Document"),
          fileUrl: String((item as { fileUrl?: string }).fileUrl || ""),
          fileType: String((item as { fileType?: string }).fileType || "pdf"),
        };
      }
      return withHref;
    });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (next as any)[key] = mapped;
  }

  if (!next.users.length) {
    next.users = [
      {
        id: "user-super",
        username: process.env.ADMIN_USERNAME?.trim() || "admin",
        name: "Super Admin",
        email: "admin@tridentenergy.com",
        role: "super_admin",
        passwordHash: hashSync(
          process.env.ADMIN_PASSWORD || "TridentAdmin2026!",
          12
        ),
        active: true,
        twoFactorEnabled: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];
  }

  if (!Array.isArray(next.backups)) {
    next.backups = [];
  }
  if (!Array.isArray(next.passwordResets)) {
    next.passwordResets = [];
  }

  return next;
}

function normalizeForm(f: FormSubmission): FormSubmission {
  return {
    id: String(f.id || crypto.randomUUID()),
    name: String(f.name || ""),
    email: String(f.email || ""),
    company: String(f.company || ""),
    phone: String(f.phone || ""),
    subject: String(f.subject || ""),
    message: String(f.message || ""),
    attachmentName: f.attachmentName ? String(f.attachmentName) : undefined,
    status:
      f.status === "read" ||
      f.status === "replied" ||
      f.status === "spam" ||
      f.status === "new"
        ? f.status
        : "new",
    ip: String(f.ip || ""),
    userAgent: String((f as { userAgent?: string }).userAgent || ""),
    browser: String((f as { browser?: string }).browser || ""),
    emailStatus:
      (f as { emailStatus?: FormSubmission["emailStatus"] }).emailStatus ||
      "skipped",
    createdAt: String(f.createdAt || new Date().toISOString()),
    repliedAt: f.repliedAt ? String(f.repliedAt) : undefined,
    replyNote: f.replyNote ? String(f.replyNote) : undefined,
  };
}
