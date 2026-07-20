"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { adminFetch } from "@/components/admin/useAdminApi";

type HealthStatus = "green" | "red" | "yellow";

type SystemPayload = {
  overall: HealthStatus;
  checks: { key: string; label: string; status: HealthStatus; detail: string }[];
  meta: {
    serverTime: string;
    nodeVersion: string;
    nextVersion: string;
    appVersion: string;
    environment: string;
    region: string;
    cmsVersion: number;
    autoBackupEnabled: boolean;
    autoBackupCron: string;
  };
};

const color: Record<HealthStatus, string> = {
  green: "bg-emerald-500",
  yellow: "bg-amber-400",
  red: "bg-rose-500",
};

const label: Record<HealthStatus, string> = {
  green: "Healthy",
  yellow: "Degraded",
  red: "Critical",
};

export default function SystemHealthPage() {
  const [data, setData] = useState<SystemPayload | null>(null);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      const res = await adminFetch<SystemPayload>("/api/admin/system");
      setData(res);
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load");
    }
  };

  useEffect(() => {
    void load();
    const id = setInterval(() => void load(), 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <AdminShell
      title="System Health"
      description="Live status of database, storage, email, analytics, and runtime environment."
      actions={
        <button type="button" className="admin-btn admin-btn-ghost" onClick={() => void load()}>
          Refresh
        </button>
      }
    >
      {error ? <p className="text-sm text-rose-600">{error}</p> : null}
      {!data ? (
        <p className="text-sm text-slate-500">Loading system status…</p>
      ) : (
        <>
          <div className="admin-card mb-5 flex flex-wrap items-center gap-4 p-5">
            <span className={`inline-block size-3 rounded-full ${color[data.overall]}`} />
            <div>
              <p className="text-lg font-semibold text-slate-900">
                System Health: {label[data.overall]}
              </p>
              <p className="text-sm text-slate-500">
                {data.meta.environment} · {data.meta.region} · CMS v{data.meta.cmsVersion}
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {data.checks.map((check) => (
              <div key={check.key} className="admin-card p-4">
                <div className="flex items-center gap-2">
                  <span className={`size-2.5 rounded-full ${color[check.status]}`} />
                  <h2 className="text-sm font-semibold text-slate-900">{check.label}</h2>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">{check.detail}</p>
              </div>
            ))}
          </div>

          <div className="admin-card mt-5 grid gap-3 p-5 text-sm text-slate-600 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
                Server time
              </p>
              <p className="mt-1 font-medium text-slate-800">{data.meta.serverTime}</p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
                Node.js
              </p>
              <p className="mt-1 font-medium text-slate-800">{data.meta.nodeVersion}</p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
                Next.js
              </p>
              <p className="mt-1 font-medium text-slate-800">{data.meta.nextVersion}</p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
                Build / app version
              </p>
              <p className="mt-1 font-medium text-slate-800">{data.meta.appVersion}</p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
                Auto backup
              </p>
              <p className="mt-1 font-medium text-slate-800">
                {data.meta.autoBackupEnabled
                  ? `Enabled (${data.meta.autoBackupCron || "daily"})`
                  : "Disabled"}
              </p>
            </div>
          </div>
        </>
      )}
    </AdminShell>
  );
}
