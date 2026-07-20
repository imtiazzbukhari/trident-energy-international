"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { adminFetch } from "@/components/admin/useAdminApi";
import type { AnalyticsSnapshot } from "@/cms/types";

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState<AnalyticsSnapshot | null>(null);
  const [gaId, setGaId] = useState("");

  useEffect(() => {
    void adminFetch<{
      data: {
        analytics: AnalyticsSnapshot;
        integrations?: { ga4?: { measurementId?: string } };
        settings: { analyticsGaId: string };
      };
    }>("/api/admin/content").then((res) => {
      const db = res.data;
      setAnalytics(db.analytics);
      setGaId(
        db.integrations?.ga4?.measurementId ||
          db.settings?.analyticsGaId ||
          ""
      );
    });
  }, []);

  return (
    <AdminShell
      title="Analytics"
      description="Traffic widgets and form metrics. Configure GA4 under Integrations → Google Analytics 4."
    >
      <p className="mb-4 text-sm text-slate-500">
        GA property: {gaId || "Not configured"} · Configure at{" "}
        <a href="/admin/integrations/ga4" className="font-semibold text-sky-700">
          Integrations → GA4
        </a>
      </p>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Page views", analytics?.pageViews],
          ["Visitors", analytics?.visitors],
          ["Form submissions", analytics?.formSubmissions],
          ["Downloads", analytics?.downloads],
        ].map(([label, value]) => (
          <div key={String(label)} className="admin-card p-5">
            <p className="text-xs font-bold tracking-wide text-slate-500 uppercase">
              {label}
            </p>
            <p className="mt-2 text-3xl font-semibold">{value ?? "-"}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        <div className="admin-card p-5">
          <h3 className="font-semibold">Top pages</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {(analytics?.topPages || []).map((p) => (
              <li key={p.path} className="flex justify-between gap-3">
                <span>{p.path}</span>
                <span className="font-semibold">{p.views}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="admin-card p-5">
          <h3 className="font-semibold">Countries</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {(analytics?.countries || []).map((c) => (
              <li key={c.name} className="flex justify-between gap-3">
                <span>{c.name}</span>
                <span className="font-semibold">{c.value}%</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="admin-card p-5">
          <h3 className="font-semibold">Devices</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {(analytics?.devices || []).map((d) => (
              <li key={d.name} className="flex justify-between gap-3">
                <span>{d.name}</span>
                <span className="font-semibold">{d.value}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AdminShell>
  );
}
