"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { AdminNav } from "./AdminNav";
import { ToastProvider } from "./Toast";
import { adminFetch } from "./useAdminApi";
import "./admin.css";

export function AdminShell({
  title,
  description,
  children,
  actions,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [results, setResults] = useState<
    { type: string; title: string; href: string }[]
  >([]);

  useEffect(() => {
    if (q.trim().length < 2) {
      setResults([]);
      return;
    }
    const t = window.setTimeout(() => {
      void adminFetch<{ data: { type: string; title: string; href: string }[] }>(
        `/api/admin/search?q=${encodeURIComponent(q)}`
      )
        .then((res) => setResults(res.data))
        .catch(() => setResults([]));
    }, 220);
    return () => window.clearTimeout(t);
  }, [q]);

  return (
    <ToastProvider>
      <div className="admin-shell">
        <div className="mx-auto flex min-h-svh max-w-[1600px]">
          <aside className="admin-sidebar fixed inset-y-0 left-0 z-40 hidden w-64 lg:block">
            <AdminNav />
          </aside>

          {open ? (
            <div className="fixed inset-0 z-50 lg:hidden">
              <button
                type="button"
                className="absolute inset-0 bg-black/50"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              />
              <aside className="admin-sidebar absolute inset-y-0 left-0 w-[min(18rem,86vw)] shadow-2xl">
                <div className="flex justify-end p-3">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="rounded-full p-2 text-white/80 hover:bg-white/10"
                    aria-label="Close"
                  >
                    <X className="size-5" />
                  </button>
                </div>
                <AdminNav onNavigate={() => setOpen(false)} />
              </aside>
            </div>
          ) : null}

          <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
            <header className="sticky top-0 z-30 border-b border-[var(--admin-line)] bg-white/90 px-4 py-3 backdrop-blur md:px-6">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex items-center gap-2 lg:hidden">
                    <button
                      type="button"
                      onClick={() => setOpen(true)}
                      className="rounded-lg border border-[var(--admin-line)] p-2"
                      aria-label="Open menu"
                    >
                      <Menu className="size-4" />
                    </button>
                    <span className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                      Admin
                    </span>
                  </div>
                  <h1 className="truncate text-xl font-semibold text-slate-900 md:text-2xl">
                    {title}
                  </h1>
                  {description ? (
                    <p className="mt-1 max-w-2xl text-sm text-slate-500">
                      {description}
                    </p>
                  ) : null}
                  <div className="relative mt-3 max-w-md">
                    <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
                    <input
                      className="admin-input !pl-9"
                      placeholder="Search pages, products, media, forms…"
                      value={q}
                      onChange={(e) => setQ(e.target.value)}
                      aria-label="Global admin search"
                    />
                    {results.length > 0 ? (
                      <div className="absolute inset-x-0 top-[calc(100%+0.35rem)] z-40 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl">
                        {results.map((r) => (
                          <Link
                            key={`${r.href}-${r.title}`}
                            href={r.href}
                            className="block px-3 py-2 text-sm hover:bg-slate-50"
                            onClick={() => {
                              setQ("");
                              setResults([]);
                            }}
                          >
                            <span className="text-[10px] font-bold tracking-wide text-slate-400 uppercase">
                              {r.type}
                            </span>
                            <span className="ml-2 font-medium text-slate-800">
                              {r.title}
                            </span>
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
                {actions ? (
                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    {actions}
                  </div>
                ) : null}
              </div>
            </header>
            <main className="flex-1 px-4 py-5 md:px-6 md:py-7">{children}</main>
          </div>
        </div>
      </div>
    </ToastProvider>
  );
}
