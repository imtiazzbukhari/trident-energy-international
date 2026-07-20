import type { IntegrationsConfig, SmtpConfig, WhatsAppConfig } from "./types";

/** Overlay SMTP_* env vars when CMS SMTP is empty. */
export function resolveSmtp(smtp: SmtpConfig): SmtpConfig {
  const host = process.env.SMTP_HOST?.trim();
  if (smtp.enabled && smtp.host) return smtp;
  if (!host) return smtp;

  const contact =
    process.env.CONTACT_EMAIL?.trim() ||
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
    smtp.adminEmail;

  return {
    ...smtp,
    enabled: true,
    host,
    port: process.env.SMTP_PORT?.trim() || smtp.port || "587",
    username: process.env.SMTP_USER?.trim() || smtp.username,
    password: process.env.SMTP_PASS?.trim() || smtp.password,
    senderEmail: contact || smtp.senderEmail,
    replyToEmail: contact || smtp.replyToEmail,
    adminEmail: contact || smtp.adminEmail,
    connectionStatus: "untested",
  };
}

/** Overlay GA / GTM / Search Console / pixels from env. */
export function resolveIntegrations(
  integrations: IntegrationsConfig
): IntegrationsConfig {
  const ga =
    process.env.GOOGLE_ANALYTICS_ID?.trim() ||
    process.env.NEXT_PUBLIC_GA_ID?.trim() ||
    "";
  const gtm =
    process.env.GOOGLE_TAG_MANAGER_ID?.trim() ||
    process.env.NEXT_PUBLIC_GTM_ID?.trim() ||
    "";
  const verification = process.env.GOOGLE_SITE_VERIFICATION?.trim() || "";

  const next = {
    ...integrations,
    clarity: integrations.clarity || {
      enabled: false,
      id: "",
      connectionStatus: "disconnected" as const,
      lastTestedAt: "",
      lastError: "",
    },
    metaPixel: integrations.metaPixel || {
      enabled: false,
      id: "",
      connectionStatus: "disconnected" as const,
      lastTestedAt: "",
      lastError: "",
    },
    linkedinInsight: integrations.linkedinInsight || {
      enabled: false,
      id: "",
      connectionStatus: "disconnected" as const,
      lastTestedAt: "",
      lastError: "",
    },
    googleMaps: integrations.googleMaps || {
      enabled: false,
      apiKey: "",
      defaultEmbedUrl: "",
      connectionStatus: "disconnected" as const,
      lastTestedAt: "",
      lastError: "",
    },
    recaptcha: integrations.recaptcha || {
      enabled: false,
      siteKey: "",
      secretKey: "",
      version: "v3" as const,
      connectionStatus: "disconnected" as const,
      lastTestedAt: "",
      lastError: "",
    },
  };

  if (!next.ga4.measurementId && ga) {
    next.ga4 = {
      ...next.ga4,
      enabled: true,
      measurementId: ga,
      connectionStatus: "untested",
    };
  }
  if (!next.gtm.containerId && gtm) {
    next.gtm = {
      ...next.gtm,
      enabled: true,
      containerId: gtm,
      connectionStatus: "untested",
    };
  }
  if (!next.searchConsole.verificationToken && verification) {
    next.searchConsole = {
      ...next.searchConsole,
      enabled: true,
      verificationToken: verification,
      connectionStatus: "connected",
    };
  }

  return next;
}

/** Overlay WHATSAPP_NUMBER when CMS WhatsApp number is empty. */
export function resolveWhatsApp(whatsapp: WhatsAppConfig): WhatsAppConfig {
  const number = process.env.WHATSAPP_NUMBER?.replace(/\D/g, "") || "";
  if (whatsapp.businessNumber || !number) return whatsapp;
  return {
    ...whatsapp,
    enabled: true,
    businessNumber: number,
  };
}
