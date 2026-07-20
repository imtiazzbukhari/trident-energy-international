"use client";

import { useEffect, useState } from "react";
import type { CmsRole } from "@/cms/types";
import { AdminShell } from "@/components/admin/AdminShell";
import { adminFetch } from "@/components/admin/useAdminApi";
import { useToast } from "@/components/admin/Toast";

type UserRow = {
  id: string;
  username: string;
  name: string;
  email: string;
  role: CmsRole;
  active: boolean;
  twoFactorEnabled: boolean;
  lastLoginAt?: string;
};

const roles: CmsRole[] = [
  "super_admin",
  "admin",
  "editor",
  "content_manager",
  "seo_manager",
  "viewer",
];

export default function UsersPage() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [history, setHistory] = useState<
    { id: string; username: string; ip: string; success: boolean; createdAt: string }[]
  >([]);
  const { notify } = useToast();
  const [form, setForm] = useState({
    username: "",
    name: "",
    email: "",
    password: "",
    role: "editor" as CmsRole,
  });

  const load = async () => {
    const res = await adminFetch<{
      data: UserRow[];
      loginHistory: typeof history;
    }>("/api/admin/users");
    setUsers(res.data);
    setHistory(res.loginHistory || []);
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- mount-only load
  }, []);

  return (
    <AdminShell
      title="Users & Roles"
      description="Manage Super Admin, Admin, Editor, Content Manager, SEO Manager, and Viewer access."
    >
      <div className="admin-card mb-5 grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-3">
        <input className="admin-input" placeholder="Username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
        <input className="admin-input" placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="admin-input" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="admin-input" type="password" placeholder="Strong password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <select className="admin-select" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as CmsRole })}>
          {roles.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
        <button
          type="button"
          className="admin-btn admin-btn-primary"
          onClick={async () => {
            try {
              await adminFetch("/api/admin/users", {
                method: "POST",
                body: JSON.stringify(form),
              });
              notify("success", "User created");
              setForm({ username: "", name: "", email: "", password: "", role: "editor" });
              await load();
            } catch (e) {
              notify("error", "Failed", e instanceof Error ? e.message : "");
            }
          }}
        >
          Add user
        </button>
      </div>

      <div className="admin-card overflow-x-auto">
        <table className="admin-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>2FA</th>
              <th>Last login</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>
                  <div className="font-semibold">{u.name}</div>
                  <div className="text-xs text-slate-500">{u.username} · {u.email}</div>
                </td>
                <td>
                  <select
                    className="admin-select"
                    value={u.role}
                    onChange={async (e) => {
                      await adminFetch("/api/admin/users", {
                        method: "PATCH",
                        body: JSON.stringify({ id: u.id, role: e.target.value }),
                      });
                      notify("success", "Role updated");
                      await load();
                    }}
                  >
                    {roles.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </td>
                <td>{u.twoFactorEnabled ? "On" : "Off"}</td>
                <td className="text-xs text-slate-500">
                  {u.lastLoginAt ? new Date(u.lastLoginAt).toLocaleString() : "-"}
                </td>
                <td>{u.active ? "Active" : "Disabled"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="admin-card mt-5 p-5">
        <h2 className="text-lg font-semibold">Login history</h2>
        <ul className="mt-3 space-y-2 text-sm text-slate-600">
          {history.slice(0, 20).map((h) => (
            <li key={h.id}>
              {h.username} · {h.ip} · {h.success ? "success" : "failed"} ·{" "}
              {new Date(h.createdAt).toLocaleString()}
            </li>
          ))}
        </ul>
      </div>
    </AdminShell>
  );
}
