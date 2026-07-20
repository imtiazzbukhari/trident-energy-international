"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { adminFetch } from "@/components/admin/useAdminApi";
import type { ActivityEntry, RevisionEntry } from "@/cms/types";

export default function ActivityPage() {
  const [activity, setActivity] = useState<ActivityEntry[]>([]);
  const [revisions, setRevisions] = useState<RevisionEntry[]>([]);

  useEffect(() => {
    void adminFetch<{
      data: { activity?: ActivityEntry[]; revisions?: RevisionEntry[] } & Record<
        string,
        unknown
      >;
    }>("/api/admin/content").then((res) => {
      const db = res.data as unknown as {
        activity: ActivityEntry[];
        revisions: RevisionEntry[];
      };
      setActivity(db.activity || []);
      setRevisions(db.revisions || []);
    });
  }, []);

  return (
    <AdminShell
      title="Activity & Revisions"
      description="Recent edits and revision history for restore workflows."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="admin-card p-5">
          <h2 className="text-lg font-semibold">Recent activity</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {activity.slice(0, 40).map((a) => (
              <li key={a.id}>
                <span className="font-semibold">{a.actor}</span> {a.action}{" "}
                <span className="text-slate-700">{a.target}</span>
                <div className="text-xs text-slate-400">
                  {new Date(a.createdAt).toLocaleString()}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="admin-card p-5">
          <h2 className="text-lg font-semibold">Revision history</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {revisions.slice(0, 40).map((r) => (
              <li key={r.id}>
                <span className="font-semibold">{r.entityType}</span> / {r.entityId}
                <div className="text-xs text-slate-500">
                  {r.editor} · {new Date(r.createdAt).toLocaleString()}
                  {r.note ? ` · ${r.note}` : ""}
                </div>
              </li>
            ))}
            {!revisions.length ? (
              <li className="text-slate-500">Revisions appear when content is saved.</li>
            ) : null}
          </ul>
        </div>
      </div>
    </AdminShell>
  );
}
