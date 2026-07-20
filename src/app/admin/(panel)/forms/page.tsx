"use client";

import { useEffect, useState } from "react";
import type { FormSubmission } from "@/cms/types";
import { AdminShell } from "@/components/admin/AdminShell";
import { adminFetch } from "@/components/admin/useAdminApi";
import { useToast } from "@/components/admin/Toast";

export default function FormsPage() {
  const [items, setItems] = useState<FormSubmission[]>([]);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const { notify } = useToast();

  const load = async () => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (status) params.set("status", status);
    const res = await adminFetch<{ data: FormSubmission[] }>(
      `/api/admin/forms?${params}`
    );
    setItems(res.data);
  };

  useEffect(() => {
    void load();
    // Initial load only; filters are applied via Search button.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const exportCsv = () => {
    const header = [
      "name",
      "email",
      "company",
      "phone",
      "subject",
      "message",
      "status",
      "ip",
      "browser",
      "emailStatus",
      "createdAt",
      "repliedAt",
      "replyNote",
    ];
    const rows = items.map((f) =>
      [
        f.name,
        f.email,
        f.company,
        f.phone,
        f.subject,
        f.message,
        f.status,
        f.ip,
        f.browser,
        f.emailStatus,
        f.createdAt,
        f.repliedAt || "",
        f.replyNote || "",
      ]
        .map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`)
        .join(",")
    );
    const blob = new Blob([[header.join(","), ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `trident-forms-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    notify("success", "CSV exported");
  };

  return (
    <AdminShell
      title="Form Inbox"
      description="Inquiries with date, IP, browser, email delivery status, reply, and CSV export."
      actions={
        <>
          <button type="button" className="admin-btn admin-btn-ghost" onClick={exportCsv}>
            Export CSV
          </button>
          <button type="button" className="admin-btn admin-btn-primary" onClick={() => load()}>
            Refresh
          </button>
        </>
      }
    >
      <div className="mb-4 flex flex-wrap gap-2">
        <input
          className="admin-input max-w-xs"
          placeholder="Search…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && load()}
        />
        <select
          className="admin-select max-w-[10rem]"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">All statuses</option>
          <option value="new">Unread</option>
          <option value="read">Read</option>
          <option value="replied">Replied</option>
          <option value="spam">Spam</option>
        </select>
        <button type="button" className="admin-btn admin-btn-ghost" onClick={() => load()}>
          Apply
        </button>
      </div>

      <div className="admin-card overflow-x-auto">
        <table className="admin-table">
          <thead>
            <tr>
              <th>From</th>
              <th>Subject</th>
              <th>Meta</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((f) => (
              <tr key={f.id} className={f.status === "new" ? "bg-sky-50/40" : undefined}>
                <td>
                  <div className="font-semibold">{f.name}</div>
                  <div className="text-xs text-slate-500">{f.email}</div>
                  {f.company ? (
                    <div className="text-xs text-slate-400">{f.company}</div>
                  ) : null}
                </td>
                <td>
                  <div className="font-medium">{f.subject || "-"}</div>
                  <div className="line-clamp-2 text-xs text-slate-500">{f.message}</div>
                </td>
                <td className="text-xs text-slate-500">
                  <div>{new Date(f.createdAt).toLocaleString()}</div>
                  <div>IP: {f.ip || "-"}</div>
                  <div>Browser: {f.browser || "-"}</div>
                  <div>Email: {f.emailStatus || "-"}</div>
                </td>
                <td>
                  <span className="admin-badge admin-badge-draft">
                    {f.status === "new" ? "unread" : f.status}
                  </span>
                </td>
                <td>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="admin-btn admin-btn-ghost !px-2 !py-1 text-xs"
                      onClick={async () => {
                        await adminFetch("/api/admin/forms", {
                          method: "PATCH",
                          body: JSON.stringify({
                            id: f.id,
                            status: f.status === "new" ? "read" : "new",
                          }),
                        });
                        notify(
                          "success",
                          f.status === "new" ? "Marked as read" : "Marked unread"
                        );
                        await load();
                      }}
                    >
                      {f.status === "new" ? "Mark Read" : "Mark Unread"}
                    </button>
                    <button
                      type="button"
                      className="admin-btn admin-btn-ghost !px-2 !py-1 text-xs"
                      onClick={async () => {
                        const note = window.prompt(
                          "Reply message (sent to visitor via SMTP if enabled)"
                        );
                        if (note == null) return;
                        await adminFetch("/api/admin/forms", {
                          method: "PATCH",
                          body: JSON.stringify({
                            id: f.id,
                            status: "replied",
                            replyNote: note,
                            sendReply: true,
                          }),
                        });
                        notify("success", "Reply sent / logged");
                        await load();
                      }}
                    >
                      Reply
                    </button>
                    <button
                      type="button"
                      className="admin-btn admin-btn-danger !px-2 !py-1 text-xs"
                      onClick={async () => {
                        if (!confirm("Delete submission?")) return;
                        await adminFetch(`/api/admin/forms?id=${f.id}`, {
                          method: "DELETE",
                        });
                        notify("success", "Deleted");
                        await load();
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!items.length ? (
          <p className="p-6 text-sm text-slate-500">No submissions found.</p>
        ) : null}
      </div>
    </AdminShell>
  );
}
