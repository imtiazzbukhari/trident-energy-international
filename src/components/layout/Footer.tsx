"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { footerColumns, legalLinks as fallbackLegal } from "@/data/sitemap";
import { useLocale } from "@/i18n/LocaleProvider";
import type { FooterContent } from "@/cms/types";

const socialIcons = [
  {
    key: "linkedin" as const,
    label: "LinkedIn",
    d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    key: "twitter" as const,
    label: "X",
    d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z",
  },
  {
    key: "youtube" as const,
    label: "YouTube",
    d: "M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
];

export function Footer({
  cmsFooter,
  social,
}: {
  cmsFooter?: FooterContent | null;
  social?: { linkedin: string; twitter: string; youtube: string };
  seoTitle?: string;
}) {
  const { t, locale } = useLocale();
  const linkLabels = t.footer.links as Record<string, string>;
  const columnTitles = t.footer.columns as Record<string, string>;

  const columns =
    cmsFooter?.columns?.map((col) => ({
      title: col.title,
      links: col.links.map((l) => ({ label: l.label, href: l.href })),
    })) ?? footerColumns;

  const legal =
    cmsFooter?.legalLinks?.map((l) => ({ label: l.label, href: l.href })) ??
    fallbackLegal;

  const tagline =
    cmsFooter && locale === "en" ? cmsFooter.tagline : t.footer.tagline;
  const copyright =
    cmsFooter && locale === "en" ? cmsFooter.copyright : t.footer.copyright;

  const socialLinks = socialIcons
    .map((s) => ({
      ...s,
      href: social?.[s.key] || "#",
    }))
    .filter((s) => s.href && s.href !== "#");

  return (
    <footer className="bg-dark text-white" data-footer-reveal>
      <Container className="pt-[clamp(3.5rem,6vw,5rem)] pb-10">
        <div className="mb-14 flex justify-end border-b border-white/[0.1] pb-12">
          <div className="flex items-center gap-3">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="inline-flex size-9 items-center justify-center rounded-full border border-white/15 text-white/55 transition-[color,border-color,background-color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/[0.06] hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="size-3.5 fill-current">
                  <path d={s.d} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-5 lg:gap-x-10">
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-5 text-[0.6875rem] font-bold tracking-[0.16em] uppercase text-white/65">
                {columnTitles[col.title] ?? col.title}
              </h3>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={`${col.title}-${l.href}-${l.label}`}>
                    <Link
                      href={l.href}
                      className="text-[0.8125rem] leading-snug text-white/45 transition-[color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-x-0.5 hover:text-white"
                    >
                      {linkLabels[l.label] ?? l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-16 text-[clamp(1.35rem,2.6vw,1.9rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-white uppercase">
          {tagline}
        </p>

        <div className="mt-12 flex flex-col gap-5 border-t border-white/[0.1] pt-7 text-[0.75rem] leading-relaxed text-white/40 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {new Date().getFullYear()} {copyright}
          </p>
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {legal.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="transition-colors duration-300 hover:text-white"
              >
                {linkLabels[l.label] ?? l.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
