"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Counter } from "@/components/ui/Counter";
import { useLocale } from "@/i18n/LocaleProvider";

const links = [
  { label: "Digital engineering", href: "/services" },
  { label: "Lifecycle assurance", href: "/services/lifecycle" },
  { label: "Sustainability", href: "/sustainability" },
] as const;

const stats = [
  { value: 40, suffix: "+", label: "Countries served" },
  { value: 25, suffix: "+", label: "Years of engineering" },
  { value: 1200, suffix: "+", label: "Projects delivered" },
] as const;

export function TechnologyBanner() {
  const { t } = useLocale();
  const linkLabels = t.technology.links as Record<string, string>;
  const statLabels = [
    t.technology.stats.countries,
    t.technology.stats.years,
    t.technology.stats.projects,
  ];

  return (
    <section className="cta-depth relative overflow-hidden bg-dark text-white" data-reveal>
      <div className="absolute inset-0 opacity-[0.22]">
        <Image
          src="/images/industry-ups.png"
          alt=""
          fill
          quality={60}
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/96 to-dark/90" />

      <Container className="relative py-[clamp(4rem,7.5vw,6.5rem)]">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:items-start lg:gap-16 xl:gap-20">
          <div>
            <div className="eyebrow-row">
              <span className="rule" />
              <p className="kicker !text-white/50">{t.technology.kicker}</p>
            </div>
            <h2 className="section-title max-w-[18rem] !text-white">
              {t.technology.title}
            </h2>

            <ul className="mt-9 max-w-sm space-y-1 border-t border-white/10">
              {links.map((item) => (
                <li key={item.href} className="border-b border-white/10">
                  <Link
                    href={item.href}
                    className="group flex items-center gap-2.5 py-3.5 text-[1.0625rem] font-medium !text-white/85 transition-[transform,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-x-1.5 hover:!text-white"
                  >
                    <ArrowRight
                      className="size-3.5 shrink-0 text-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      strokeWidth={2.25}
                    />
                    <span>{linkLabels[item.label] ?? item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <Button href="/about" variant="accent" arrow size="lg">
                {t.technology.cta}
              </Button>
            </div>
          </div>

          <div className="lg:pt-12">
            <p className="max-w-[30rem] text-[1.0625rem] leading-[1.7] !text-white/72">
              {t.technology.body}
            </p>

            <div className="mt-12 grid grid-cols-3 gap-3 border-t border-white/15 pt-9 sm:gap-6">
              {stats.map((stat, index) => (
                <div key={stat.label}>
                  <p className="text-[clamp(1.85rem,3.3vw,2.65rem)] font-semibold tracking-[-0.04em] leading-none text-accent tabular-nums">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-2.5 text-[0.6875rem] leading-snug tracking-[0.06em] uppercase !text-white/48">
                    {statLabels[index] ?? stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
