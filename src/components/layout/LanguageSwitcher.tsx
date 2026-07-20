"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Globe } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";

const options: { id: Locale; label: string; short: string }[] = [
  { id: "en", label: "English", short: "EN" },
  { id: "zh", label: "中文", short: "中文" },
];

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLocale();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = options.find((o) => o.id === locale) ?? options[0];

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-2 text-[0.8125rem] font-medium text-primary/70",
          "transition-[color,background-color,transform] duration-300 hover:bg-light hover:text-primary",
          "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary",
          open && "bg-light text-primary"
        )}
        aria-label={t.common.language}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <Globe
          className={cn(
            "size-4 transition-transform duration-300",
            open && "rotate-12"
          )}
          strokeWidth={1.75}
        />
        <span className="hidden sm:inline">{current.short}</span>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            role="listbox"
            aria-label={t.common.language}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 top-[calc(100%+0.35rem)] z-[60] min-w-[9.5rem] overflow-hidden rounded-[var(--radius)] border border-[#e8e8e8] bg-white py-1 shadow-[0_12px_32px_rgba(0,20,52,0.12)]"
          >
            {options.map((option) => {
              const active = option.id === locale;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    setLocale(option.id);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left text-[0.875rem] transition-colors duration-200",
                    active
                      ? "bg-light font-semibold text-primary"
                      : "font-medium text-muted hover:bg-light hover:text-primary"
                  )}
                >
                  <span>{option.label}</span>
                  {active ? (
                    <Check
                      className="size-3.5 text-secondary"
                      strokeWidth={2.5}
                    />
                  ) : null}
                </button>
              );
            })}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
