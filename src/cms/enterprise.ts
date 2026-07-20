import type {
  CompanyProfile,
  ContactInfo,
  IntegrationsConfig,
  SmtpConfig,
  SocialLinks,
  SocialPlatform,
  SocialPlatformId,
  TrackingPixelConfig,
  WhatsAppConfig,
} from "./types";

const ts = () => new Date().toISOString();

const PLATFORM_META: { id: SocialPlatformId; label: string }[] = [
  { id: "linkedin", label: "LinkedIn" },
  { id: "facebook", label: "Facebook" },
  { id: "instagram", label: "Instagram" },
  { id: "youtube", label: "YouTube" },
  { id: "twitter", label: "X (Twitter)" },
  { id: "whatsapp", label: "WhatsApp" },
  { id: "wechat", label: "WeChat" },
  { id: "telegram", label: "Telegram" },
  { id: "tiktok", label: "TikTok" },
  { id: "pinterest", label: "Pinterest" },
  { id: "threads", label: "Threads" },
];

export function defaultSocialPlatform(
  id: SocialPlatformId,
  url = "",
  enabled = Boolean(url)
): SocialPlatform {
  const label = PLATFORM_META.find((p) => p.id === id)?.label || id;
  return {
    id,
    label,
    url,
    enabled,
    openInNewTab: true,
    showInHeader: false,
    showInFooter: ["linkedin", "twitter", "youtube"].includes(id),
    showOnContact: true,
    showFloating: false,
  };
}

export function createDefaultSocial(partial?: Partial<Record<SocialPlatformId, string>>): SocialLinks {
  return {
    platforms: PLATFORM_META.map((p) =>
      defaultSocialPlatform(p.id, partial?.[p.id] || "", Boolean(partial?.[p.id]))
    ),
    updatedAt: ts(),
  };
}

function emptyPixel(): TrackingPixelConfig {
  return {
    enabled: false,
    id: "",
    connectionStatus: "disconnected",
    lastTestedAt: "",
    lastError: "",
  };
}

export function createDefaultIntegrations(
  gaId = "",
  gtmId = ""
): IntegrationsConfig {
  return {
    ga4: {
      enabled: Boolean(gaId),
      measurementId: gaId,
      connectionStatus: gaId ? "untested" : "disconnected",
      lastTestedAt: "",
      lastError: "",
    },
    gtm: {
      enabled: Boolean(gtmId),
      containerId: gtmId,
      connectionStatus: gtmId ? "untested" : "disconnected",
      lastTestedAt: "",
      lastError: "",
    },
    searchConsole: {
      enabled: false,
      verificationMetaTag: "",
      verificationToken: "",
      connectionStatus: "disconnected",
    },
    clarity: emptyPixel(),
    metaPixel: emptyPixel(),
    linkedinInsight: emptyPixel(),
    googleMaps: {
      enabled: false,
      apiKey: "",
      defaultEmbedUrl: "",
      connectionStatus: "disconnected",
      lastTestedAt: "",
      lastError: "",
    },
    recaptcha: {
      enabled: false,
      siteKey: "",
      secretKey: "",
      version: "v3",
      connectionStatus: "disconnected",
      lastTestedAt: "",
      lastError: "",
    },
    updatedAt: ts(),
  };
}

export function createDefaultSmtp(fromSettings?: {
  smtpHost?: string;
  smtpPort?: string;
  smtpUser?: string;
  smtpPass?: string;
  smtpFrom?: string;
  notifyEmail?: string;
}): SmtpConfig {
  return {
    enabled: Boolean(fromSettings?.smtpHost),
    host: fromSettings?.smtpHost || "",
    port: fromSettings?.smtpPort || "587",
    encryption: "tls",
    username: fromSettings?.smtpUser || "",
    password: fromSettings?.smtpPass || "",
    senderName: "Trident Energy International",
    senderEmail: fromSettings?.smtpFrom || "noreply@tridentenergy.com",
    replyToEmail: fromSettings?.notifyEmail || "contact@tridentenergy.com",
    adminEmail: fromSettings?.notifyEmail || "contact@tridentenergy.com",
    connectionStatus: fromSettings?.smtpHost ? "untested" : "disconnected",
    lastTestedAt: "",
    lastError: "",
    updatedAt: ts(),
  };
}

export function createDefaultWhatsApp(number = ""): WhatsAppConfig {
  return {
    enabled: Boolean(number),
    businessNumber: number.replace(/\D/g, ""),
    countryCode: "86",
    defaultGreeting: "Hello! How can Trident Energy help you today?",
    offlineMessage:
      "Thank you for contacting Trident Energy. Our team is currently offline and will reply during business hours.",
    workingHours: "Monday-Friday, 9:00-18:00 (GMT+8)",
    departments: [
      {
        id: "dept-sales",
        name: "Sales",
        number: "",
        enabled: true,
        greeting: "I'd like to request a quotation.",
      },
      {
        id: "dept-tech",
        name: "Technical Support",
        number: "",
        enabled: true,
        greeting: "I need technical support.",
      },
      {
        id: "dept-careers",
        name: "Careers",
        number: "",
        enabled: true,
        greeting: "I'd like to discuss career opportunities.",
      },
      {
        id: "dept-general",
        name: "General Inquiry",
        number: "",
        enabled: true,
        greeting: "I'd like to know more about your products.",
      },
    ],
    showOnDesktop: true,
    showOnMobile: true,
    position: "right",
    buttonStyle: "solid",
    customIconUrl: "",
    ctaText: "Chat with us",
    visibility: "entire",
    autoMessages: [
      "I'd like to know more about your products.",
      "I need technical support.",
      "I'd like to request a quotation.",
      "I want to become a partner.",
      "I'd like to discuss a project.",
    ],
    updatedAt: ts(),
  };
}

export function createDefaultCompany(): CompanyProfile {
  return {
    companyName: "Trident Energy International",
    legalCompanyName: "Trident Energy International",
    brandName: "Trident Energy",
    registrationNumber: "",
    taxVatNumber: "",
    foundedYear: "2010",
    ceo: "",
    description:
      "Trident Energy International engineers UPS systems, battery energy storage, telecom power, and solar infrastructure for mission-critical operations worldwide.",
    mission:
      "Deliver engineered power infrastructure that protects uptime for industries that cannot pause.",
    vision:
      "Be the trusted global partner for critical power and energy storage excellence.",
    coreValues:
      "Engineering excellence, reliability, integrity, partnership, and continuous improvement.",
    headOfficeAddress: "",
    officeLocations: "",
    phone: "",
    salesPhone: "",
    supportPhone: "",
    emergencyPhone: "",
    email: "contact@tridentenergy.com",
    salesEmail: "sales@tridentenergy.com",
    supportEmail: "support@tridentenergy.com",
    careersEmail: "careers@tridentenergy.com",
    businessHours: "Monday-Friday, 9:00-18:00",
    googleMapsUrl: "",
    googleMapsEmbed: "",
    copyrightText: "Trident Energy International",
    footerDescription: "Engineered for uptime",
    companyLogo: "/brand/logo.png",
    darkLogo: "/brand/logo.png",
    lightLogo: "/brand/logo.png",
    favicon: "/icon.png",
    updatedAt: ts(),
  };
}

export function createDefaultContact(): ContactInfo {
  return {
    email: "contact@tridentenergy.com",
    phone: "",
    salesEmail: "sales@tridentenergy.com",
    supportEmail: "support@tridentenergy.com",
    careersEmail: "careers@tridentenergy.com",
    salesPhone: "",
    supportPhone: "",
    emergencyPhone: "",
    emergencyContact: "",
    address: "",
    headOfficeAddress: "",
    officeLocations: "",
    hours: "Monday-Friday, 9:00-18:00",
    supportHours: "Monday-Friday, 9:00-18:00",
    mapEmbedUrl: "",
    googleMapsUrl: "",
    whatsapp: "",
    updatedAt: ts(),
  };
}

export function normalizeSocial(raw: unknown): SocialLinks {
  const base = createDefaultSocial();
  if (!raw || typeof raw !== "object") return base;
  const input = raw as Record<string, unknown>;

  if (Array.isArray(input.platforms)) {
    const byId = new Map(
      (input.platforms as SocialPlatform[]).map((p) => [p.id, p])
    );
    return {
      platforms: base.platforms.map((p) => {
        const existing = byId.get(p.id);
        return existing
          ? {
              ...p,
              ...existing,
              id: p.id,
              label: existing.label || p.label,
              url: String(existing.url || ""),
              enabled: Boolean(existing.enabled),
              openInNewTab: existing.openInNewTab !== false,
              showInHeader: Boolean(existing.showInHeader),
              showInFooter: Boolean(existing.showInFooter),
              showOnContact: existing.showOnContact !== false,
              showFloating: Boolean(existing.showFloating),
            }
          : p;
      }),
      updatedAt: String(input.updatedAt || ts()),
    };
  }

  return createDefaultSocial({
    linkedin: String(input.linkedin || ""),
    twitter: String(input.twitter || ""),
    youtube: String(input.youtube || ""),
    wechat: String(input.wechat || ""),
    facebook: String(input.facebook || ""),
  });
}

export function socialUrl(
  social: SocialLinks | null | undefined,
  id: SocialPlatformId
): string {
  const platform = social?.platforms?.find((p) => p.id === id && p.enabled);
  return platform?.url || "";
}

export function footerSocialUrls(social: SocialLinks | null | undefined) {
  const pick = (id: SocialPlatformId) => {
    const p = social?.platforms?.find(
      (x) => x.id === id && x.enabled && x.showInFooter && x.url
    );
    return p?.url || "";
  };
  return {
    linkedin: pick("linkedin"),
    twitter: pick("twitter"),
    youtube: pick("youtube"),
  };
}
