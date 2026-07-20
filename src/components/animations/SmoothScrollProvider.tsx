"use client";

import { useEffect } from "react";

/** Scroll reveals - GSAP loaded on demand so it stays off the critical path. */
export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let cancelled = false;
    let ctx: { revert: () => void } | null = null;

    void (async () => {
      const gsapMod = await import("gsap");
      const stMod = await import("gsap/ScrollTrigger");
      if (cancelled) return;

      const gsap = gsapMod.default;
      const { ScrollTrigger } = stMod;
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        const sections = gsap.utils.toArray<HTMLElement>("[data-reveal]");

        sections.forEach((section) => {
          const delay = Number(section.dataset.revealDelay ?? 0);
          gsap.fromTo(
            section,
            { opacity: 0.88, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              delay,
              ease: "power2.out",
              scrollTrigger: {
                trigger: section,
                start: "top 90%",
                toggleActions: "play none none none",
              },
            }
          );
        });

        const cards = gsap.utils.toArray<HTMLElement>("[data-reveal-card]");
        cards.forEach((card, i) => {
          gsap.fromTo(
            card,
            { opacity: 0.85, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.75,
              delay: Math.min(i * 0.05, 0.25),
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 92%",
                toggleActions: "play none none none",
              },
            }
          );
        });

        const footer = document.querySelector<HTMLElement>("[data-footer-reveal]");
        if (footer) {
          gsap.fromTo(
            footer,
            { opacity: 0.92, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
              ease: "power2.out",
              scrollTrigger: {
                trigger: footer,
                start: "top 95%",
                toggleActions: "play none none none",
              },
            }
          );
        }
      });
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return <>{children}</>;
}
