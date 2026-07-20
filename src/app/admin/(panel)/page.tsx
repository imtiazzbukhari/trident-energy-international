"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";
import { StatusPill } from "@/components/admin/StatusPill";
import { adminFetch } from "@/components/admin/useAdminApi";
import type { CmsDatabase } from "@/cms/types";

export default function AdminDashboardPage() {
  const [db, setDb] = useState<CmsDatabase | null>(null);

  useEffect(() => {
    void adminFetch<{ data: CmsDatabase }>("/api/admin/content")
      .then((res) => setDb(res.data))
      .catch(() => setDb(null));
  }, []);

  const storageBytes = (db?.media || []).reduce((sum, m) => sum + (m.size || 0), 0);
  const storageMb = (storageBytes / (1024 * 1024)).toFixed(1);
  const unreadForms = (db?.formSubmissions || []).filter((f) => f.status === "new").length;
  const today = new Date().toISOString().slice(0, 10);
  const todaysInquiries = (db?.formSubmissions || []).filter((f) =>
    f.createdAt.startsWith(today)
  ).length;
  const seoHealth =
    db?.seo?.metaTitle && db?.seo?.metaDescription && db?.seo?.ogImage
      ? "Good"
      : "Needs attention";

  const statusCards = [
    {
      label: "Google Analytics",
      status: db?.integrations?.ga4?.enabled
        ? db.integrations.ga4.connectionStatus
        : "disconnected",
      href: "/admin/integrations/ga4",
      detail: db?.integrations?.ga4?.measurementId || "Not configured",
    },
    {
      label: "GTM Status",
      status: db?.integrations?.gtm?.enabled
        ? db.integrations.gtm.connectionStatus
        : "disconnected",
      href: "/admin/integrations/gtm",
      detail: db?.integrations?.gtm?.containerId || "Not configured",
    },
    {
      label: "Search Console",
      status: db?.integrations?.searchConsole?.enabled
        ? db.integrations.searchConsole.connectionStatus
        : "disconnected",
      href: "/admin/integrations/search-console",
      detail: db?.integrations?.searchConsole?.verificationToken
        ? "Token set"
        : "Not configured",
    },
    {
      label: "SMTP Status",
      status: db?.smtp?.enabled ? db.smtp.connectionStatus : "disconnected",
      href: "/admin/integrations/smtp",
      detail: db?.smtp?.host || "Not configured",
    },
    {
      label: "WhatsApp Status",
      status: db?.whatsapp?.enabled ? "connected" : "disconnected",
      href: "/admin/whatsapp",
      detail: db?.whatsapp?.businessNumber
        ? `+${db.whatsapp.countryCode} ${db.whatsapp.businessNumber}`
        : "Disabled",
    },
    {
      label: "Website Status",
      status: db?.settings?.maintenanceMode ? "error" : "connected",
      href: "/admin/settings",
      detail: db?.settings?.maintenanceMode ? "Maintenance" : "Live",
    },
  ];

  const countCards = [
    { label: "Unread Messages", count: unreadForms, href: "/admin/forms" },
    { label: "Today's Inquiries", count: todaysInquiries, href: "/admin/forms" },
    { label: "Products", count: db?.products.length ?? "-", href: "/admin/products" },
    { label: "Media files", count: db?.media.length ?? "-", href: "/admin/media" },
    { label: "Users", count: db?.users.length ?? "-", href: "/admin/users" },
    { label: "Storage", count: `${storageMb} MB`, href: "/admin/media" },
  ];

  return (
    <AdminShell
      title="Dashboard"
      description="Enterprise CMS overview for Trident Energy International."
    >
      <div className="mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {statusCards.map((card) => (
          <Link
            key={card.href + card.label}
            href={card.href}
            className="admin-card p-4 transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                {card.label}
              </p>
              <StatusPill status={card.status} />
            </div>
            <p className="mt-3 text-sm font-semibold text-slate-900">{card.detail}</p>
          </Link>
        ))}
      </div>

      <div className="mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <div className="admin-card p-4">
          <p className="text-xs font-bold tracking-wide text-slate-500 uppercase">
            SEO health
          </p>
          <p className="mt-2 text-lg font-semibold text-slate-900">{seoHealth}</p>
        </div>
        <div className="admin-card p-4">
          <p className="text-xs font-bold tracking-wide text-slate-500 uppercase">
            Last login
          </p>
          <p className="mt-2 text-sm font-semibold text-slate-900">
            {db?.loginHistory?.[0]
              ? new Date(db.loginHistory[0].createdAt).toLocaleString()
              : "-"}
          </p>
        </div>
        <div className="admin-card p-4">
          <p className="text-xs font-bold tracking-wide text-slate-500 uppercase">
            Company
          </p>
          <p className="mt-2 text-sm font-semibold text-slate-900">
            {db?.company?.companyName || db?.settings?.siteName || "-"}
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {countCards.map((card) => (
          <Link
            key={card.href + card.label}
            href={card.href}
            className="admin-card p-5 transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <p className="text-xs font-bold tracking-[0.12em] text-slate-500 uppercase">
              {card.label}
            </p>
            <p className="mt-3 text-3xl font-semibold text-slate-900">{card.count}</p>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="admin-card p-5">
          <h2 className="text-lg font-semibold">Recent activity</h2>
          <ul className="mt-4 space-y-3">
            {(db?.activity || []).slice(0, 8).map((a) => (
              <li key={a.id} className="text-sm text-slate-600">
                <span className="font-semibold text-slate-900">{a.actor}</span>{" "}
                {a.action} <span className="text-slate-800">{a.target}</span>
                <span className="ml-2 text-xs text-slate-400">
                  {new Date(a.createdAt).toLocaleString()}
                </span>
              </li>
            ))}
            {!db?.activity?.length ? (
              <li className="text-sm text-slate-500">No recent edits yet.</li>
            ) : null}
          </ul>
        </div>
        <div className="admin-card p-5">
          <h2 className="text-lg font-semibold">Latest contact forms</h2>
          <ul className="mt-4 space-y-3">
            {(db?.formSubmissions || []).slice(0, 6).map((f) => (
              <li key={f.id} className="text-sm">
                <Link
                  href="/admin/forms"
                  className="font-semibold text-slate-900 hover:text-sky-700"
                >
                  {f.name}
                </Link>
                <span className="text-slate-500"> - {f.subject || "Inquiry"}</span>
              </li>
            ))}
            {!db?.formSubmissions?.length ? (
              <li className="text-sm text-slate-500">No submissions yet.</li>
            ) : null}
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href="/admin/integrations" className="admin-btn admin-btn-primary">
              Integrations
            </Link>
            <Link href="/admin/company" className="admin-btn admin-btn-ghost">
              Company profile
            </Link>
            <Link href="/admin/backup" className="admin-btn admin-btn-ghost">
              Backup
            </Link>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
