"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Menu, Search } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { useLocale } from "@/i18n/LocaleProvider";
import { cn } from "@/lib/cn";

const ExploreMenu = dynamic(
  () =>
    import("@/components/layout/ExploreMenu").then((m) => m.ExploreMenu),
  { ssr: false }
);

const SearchOverlay = dynamic(
  () =>
    import("@/components/layout/SearchOverlay").then((m) => m.SearchOverlay),
  { ssr: false }
);

export function Header({
  logoSrc,
  brandName,
}: {
  logoSrc?: string;
  brandName?: string;
} = {}) {
  const [exploreOpen, setExploreOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [overlaysReady, setOverlaysReady] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t } = useLocale();

  useEffect(() => {
    if (exploreOpen || searchOpen) setOverlaysReady(true);
  }, [exploreOpen, searchOpen]);

  useEffect(() => {
    document.body.style.overflow = exploreOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [exploreOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-16 transition-[background-color,box-shadow,backdrop-filter] duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] lg:h-[4.25rem]",
          scrolled
            ? "bg-white/90 shadow-[0_8px_28px_rgba(0,20,52,0.08)] backdrop-blur-xl"
            : "bg-white/95 shadow-[0_1px_0_rgba(0,20,52,0.04)] backdrop-blur-md"
        )}
      >
        <Container className="flex h-full items-center justify-between gap-3 sm:gap-4">
          <Logo variant="color" priority src={logoSrc} title={brandName} />

          <div className="flex items-center gap-0.5 sm:gap-1">
            <button
              type="button"
              onClick={() => setExploreOpen(true)}
              className={cn(
                "inline-flex items-center gap-1.5 px-1.5 py-2 text-[0.875rem] font-semibold tracking-[-0.01em] text-primary",
                "transition-[transform,opacity,color,background-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                "hover:translate-x-1 hover:text-secondary sm:gap-2 sm:px-3 sm:text-[0.9375rem]",
                "focus-visible:rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary",
                exploreOpen && "text-secondary"
              )}
              aria-label={t.header.explore}
              aria-expanded={exploreOpen}
              aria-controls="explore-menu"
            >
              <span className="max-w-[9.5rem] truncate sm:max-w-none">
                {t.header.explore}
              </span>
              <Menu className="size-5 shrink-0" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden size-10 items-center justify-center rounded-full text-primary/70 transition-[color,background-color,transform] duration-300 hover:scale-105 hover:bg-light hover:text-primary sm:inline-flex focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
              aria-label={t.header.search}
              aria-expanded={searchOpen}
            >
              <Search className="size-[1.125rem]" strokeWidth={1.75} />
            </button>

            <LanguageSwitcher />

            <div className="ml-0.5 sm:ml-2">
              <Button
                href="/contact"
                variant="accent"
                size="sm"
                className="!px-3.5 sm:!px-5"
              >
                {t.header.contact}
              </Button>
            </div>
          </div>
        </Container>
        <div
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-0 h-px transition-opacity duration-300",
            scrolled ? "bg-transparent opacity-0" : "bg-[#e5e5e5] opacity-100"
          )}
        />
      </header>

      {overlaysReady ? (
        <>
          <ExploreMenu open={exploreOpen} onClose={() => setExploreOpen(false)} />
          <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
        </>
      ) : null}
    </>
  );
}
