"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { footerColumns } from "@/data/sitemap";
import { useLocale } from "@/i18n/LocaleProvider";
import { cn } from "@/lib/cn";

type SearchItem = { label: string; href: string; group: string };

function buildIndex(): SearchItem[] {
  const items: SearchItem[] = [
    { label: "Home", href: "/", group: "Company" },
    { label: "About Trident", href: "/about", group: "Company" },
    { label: "Careers", href: "/careers", group: "Company" },
    { label: "Contact", href: "/contact", group: "Company" },
    { label: "Insights", href: "/insights", group: "Company" },
    { label: "Sustainability", href: "/sustainability", group: "Company" },
  ];

  for (const col of footerColumns) {
    for (const link of col.links) {
      items.push({ label: link.label, href: link.href, group: col.title });
    }
  }

  return items;
}

export function SearchOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t } = useLocale();
  const inputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const [query, setQuery] = useState("");
  const catalog = useMemo(() => buildIndex(), []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return catalog.slice(0, 8);
    return catalog
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q) ||
          item.href.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [catalog, query]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const id = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(id);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[80]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-[#001434]/55 backdrop-blur-[2px]"
            aria-label={t.search.close}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="absolute inset-x-0 top-0 bg-white shadow-[0_16px_48px_rgba(0,20,52,0.16)]"
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -16, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mx-auto flex w-full max-w-[90rem] items-center gap-3 px-[clamp(1.25rem,4vw,5rem)] py-5">
              <Search
                className="size-5 shrink-0 text-muted"
                strokeWidth={1.75}
                aria-hidden
              />
              <h2 id={titleId} className="sr-only">
                {t.search.title}
              </h2>
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.search.placeholder}
                className="min-w-0 flex-1 border-0 bg-transparent text-[1.0625rem] text-primary outline-none placeholder:text-muted/70"
                autoComplete="off"
                spellCheck={false}
              />
              <button
                type="button"
                onClick={onClose}
                className="inline-flex size-10 items-center justify-center rounded-full text-primary/70 transition-[color,background-color,transform] duration-300 hover:bg-light hover:text-primary"
                aria-label={t.search.close}
              >
                <X className="size-5" strokeWidth={1.75} />
              </button>
            </div>
            <div className="border-t border-[#e8e8e8] px-[clamp(1.25rem,4vw,5rem)] pb-6 pt-3">
              {results.length === 0 ? (
                <p className="py-6 text-[0.9375rem] text-muted">
                  {t.search.empty}
                </p>
              ) : (
                <ul className="grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
                  {results.map((item) => (
                    <li key={`${item.href}-${item.label}`}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={cn(
                          "group flex flex-col rounded-[var(--radius)] px-3.5 py-3 transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                          "hover:translate-x-0.5 hover:bg-light"
                        )}
                      >
                        <span className="text-[0.6875rem] font-semibold tracking-[0.12em] uppercase text-muted">
                          {item.group}
                        </span>
                        <span className="mt-1 text-[0.9375rem] font-semibold text-primary group-hover:text-secondary">
                          {item.label}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
