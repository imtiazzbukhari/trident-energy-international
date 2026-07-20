"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { IntegrationsConfig, SmtpConfig, WhatsAppConfig } from "@/cms/types";
import { AdminShell } from "@/components/admin/AdminShell";
import { StatusPill } from "@/components/admin/StatusPill";
import { adminFetch } from "@/components/admin/useAdminApi";

export default function IntegrationsHubPage() {
  const [integrations, setIntegrations] = useState<IntegrationsConfig | null>(null);
  const [smtp, setSmtp] = useState<SmtpConfig | null>(null);
  const [whatsapp, setWhatsapp] = useState<WhatsAppConfig | null>(null);

  useEffect(() => {
    void Promise.all([
      adminFetch<{ data: IntegrationsConfig }>("/api/admin/singleton/integrations"),
      adminFetch<{ data: SmtpConfig }>("/api/admin/singleton/smtp"),
      adminFetch<{ data: WhatsAppConfig }>("/api/admin/singleton/whatsapp"),
    ]).then(([i, s, w]) => {
      setIntegrations(i.data);
      setSmtp(s.data);
      setWhatsapp(w.data);
    });
  }, []);

  const cards = [
    {
      href: "/admin/integrations/ga4",
      title: "Google Analytics 4",
      status: integrations?.ga4.connectionStatus || "disconnected",
      detail: integrations?.ga4.measurementId || "Not configured",
    },
    {
      href: "/admin/integrations/gtm",
      title: "Google Tag Manager",
      status: integrations?.gtm.connectionStatus || "disconnected",
      detail: integrations?.gtm.containerId || "Not configured",
    },
    {
      href: "/admin/integrations/search-console",
      title: "Google Search Console",
      status: integrations?.searchConsole.connectionStatus || "disconnected",
      detail: integrations?.searchConsole.verificationToken
        ? "Verification token set"
        : "Not configured",
    },
    {
      href: "/admin/integrations/clarity",
      title: "Microsoft Clarity",
      status: integrations?.clarity?.connectionStatus || "disconnected",
      detail: integrations?.clarity?.id || "Not configured",
    },
    {
      href: "/admin/integrations/meta-pixel",
      title: "Meta Pixel",
      status: integrations?.metaPixel?.connectionStatus || "disconnected",
      detail: integrations?.metaPixel?.id || "Not configured",
    },
    {
      href: "/admin/integrations/linkedin",
      title: "LinkedIn Insight",
      status: integrations?.linkedinInsight?.connectionStatus || "disconnected",
      detail: integrations?.linkedinInsight?.id || "Not configured",
    },
    {
      href: "/admin/integrations/google-maps",
      title: "Google Maps",
      status: integrations?.googleMaps?.connectionStatus || "disconnected",
      detail: integrations?.googleMaps?.apiKey
        ? "API key set"
        : integrations?.googleMaps?.defaultEmbedUrl
          ? "Embed URL set"
          : "Not configured",
    },
    {
      href: "/admin/integrations/recaptcha",
      title: "reCAPTCHA",
      status: integrations?.recaptcha?.connectionStatus || "disconnected",
      detail: integrations?.recaptcha?.siteKey || "Not configured",
    },
    {
      href: "/admin/integrations/smtp",
      title: "SMTP Email",
      status: smtp?.connectionStatus || "disconnected",
      detail: smtp?.host || "Not configured",
    },
    {
      href: "/admin/whatsapp",
      title: "WhatsApp",
      status: whatsapp?.enabled ? "connected" : "disconnected",
      detail: whatsapp?.businessNumber
        ? `+${whatsapp.countryCode} ${whatsapp.businessNumber}`
        : "Not configured",
    },
  ];

  return (
    <AdminShell
      title="Integrations"
      description="Connect analytics, ads, maps, email, messaging, and bot protection — without editing code."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="admin-card p-5 transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-base font-semibold text-slate-900">{card.title}</h2>
              <StatusPill status={card.status} />
            </div>
            <p className="mt-3 text-sm text-slate-500">{card.detail}</p>
            <p className="mt-4 text-xs font-semibold tracking-wide text-sky-700 uppercase">
              Configure →
            </p>
          </Link>
        ))}
      </div>
    </AdminShell>
  );
}
