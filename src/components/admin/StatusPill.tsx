"use client";

import type { ConnectionStatus } from "@/cms/types";

const styles: Record<ConnectionStatus, string> = {
  connected: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  disconnected: "bg-slate-100 text-slate-600 ring-slate-200",
  error: "bg-red-50 text-red-700 ring-red-200",
  untested: "bg-amber-50 text-amber-700 ring-amber-200",
};

export function StatusPill({ status }: { status: ConnectionStatus | string }) {
  const key = (status in styles ? status : "disconnected") as ConnectionStatus;
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${styles[key]}`}
    >
      {status || "disconnected"}
    </span>
  );
}
