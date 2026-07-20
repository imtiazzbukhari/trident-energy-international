"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useLocale } from "@/i18n/LocaleProvider";
import { localizeValue } from "@/i18n/localize";

const news = [
  {
    kind: "feature" as const,
    title: "Q2 2026 results",
    href: "/insights/results",
    meta: "Financials",
    desc: "Strong order growth across critical power markets.",
    image: "/images/news-q2-results.png",
  },
  {
    kind: "article" as const,
    title: "How data centres are redesigning critical power architecture",
    href: "/insights",
    meta: "Insight",
    date: "10 Jul 2026",
    image: "/images/industry-datacenter.png",
  },
  {
    kind: "article" as const,
    title: "Battery storage that protects uptime and peak demand",
    href: "/insights",
    meta: "Technology",
    date: "02 Jul 2026",
    image: "/images/industry-bess.png",
  },
  {
    kind: "article" as const,
    title: "Telecom networks: power strategies for always-on coverage",
    href: "/insights",
    meta: "Industry",
    date: "24 Jun 2026",
    image: "/images/industry-telecom.png",
  },
  {
    kind: "article" as const,
    title: "Solar hybrids for industrial resilience",
    href: "/insights",
    meta: "Sustainability",
    date: "12 Jun 2026",
    image: "/images/industry-solar.png",
  },
  {
    kind: "article" as const,
    title: "Lifecycle services that extend asset performance",
    href: "/services/lifecycle",
    meta: "Services",
    date: "01 Jun 2026",
    image: "/images/industry-ups.png",
  },
] as const;

export function LatestNews() {
  const { locale, t } = useLocale();
  const items = localizeValue(news, locale);

  return (
    <section className="bg-white pb-[clamp(4.5rem,7.5vw,7rem)]" data-reveal>
      <div className="border-t border-[#e5e5e5]" />
      <Container className="pt-12 sm:pt-14">
        <div className="mb-12 max-w-[40rem] lg:mb-14">
          <div className="eyebrow-row">
            <span className="rule" />
            <p className="kicker text-muted">{t.news.kicker}</p>
          </div>
          <h2 className="section-title">{t.news.title}</h2>
          <p className="section-copy max-w-[34rem]">{t.news.body}</p>
        </div>

        <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) =>
            item.kind === "feature" ? (
              <Link
                key={item.title}
                href={item.href}
                className="group card-lift relative block min-h-[22rem] overflow-hidden rounded-[var(--radius)] bg-dark text-white shadow-[0_2px_8px_rgba(0,20,52,0.08)]"
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  quality={75}
                  className="img-zoom object-cover object-center"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20" />
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,20,52,0.55)_0%,transparent_55%)]" />
                <div
                  className="absolute inset-x-0 bottom-0 z-20 h-1 origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  style={{
                    background: "linear-gradient(90deg, #15be40, #ffffff)",
                  }}
                />
                <div className="absolute inset-0 z-10 flex flex-col justify-between p-8 sm:p-9 lg:p-10">
                  <p className="kicker !text-white/75">{item.meta}</p>
                  <div className="max-w-[20rem]">
                    <h3 className="text-[clamp(1.7rem,2.8vw,2.25rem)] font-semibold tracking-[-0.035em] uppercase leading-[1.12] !text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3.5 text-[0.9375rem] leading-[1.65] !text-white/88">
                      {item.desc}
                    </p>
                    <span className="mt-7 inline-flex items-center gap-2 text-[0.9375rem] font-semibold !text-white">
                      {t.news.readMore}
                      <ArrowRight
                        className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                        strokeWidth={2.25}
                      />
                    </span>
                  </div>
                </div>
              </Link>
            ) : (
              <Link
                key={item.title}
                href={item.href}
                className="group card-lift flex h-full flex-col overflow-hidden rounded-[var(--radius)] border border-[#E8EEF5] bg-white shadow-[0_2px_8px_rgba(0,20,52,0.04)]"
              >
                <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-[#f0f0f0]">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    quality={75}
                    className="img-zoom object-cover object-center"
                    sizes="(max-width: 1024px) 50vw, 30vw"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 z-10 h-1 origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                    style={{
                      background: "linear-gradient(90deg, #15be40, #0096ff)",
                    }}
                  />
                </div>
                <div className="flex flex-1 flex-col px-6 py-5 sm:px-7 sm:py-6">
                  <p className="kicker text-muted">{item.meta}</p>
                  <h3 className="mt-2.5 text-[1.1875rem] font-semibold leading-snug tracking-[-0.02em] text-primary transition-colors duration-300 group-hover:text-secondary">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[0.8125rem] tracking-[0.01em] text-muted">
                    {item.date}
                  </p>
                  <span className="mt-auto pt-4 inline-flex items-center gap-2 text-[0.875rem] font-semibold text-secondary opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-x-0.5 group-hover:opacity-100">
                    {t.news.readMore}
                    <ArrowRight className="size-3.5" strokeWidth={2.25} />
                  </span>
                </div>
              </Link>
            )
          )}
        </div>

        <div className="mt-14">
          <Button href="/insights" variant="secondary" arrow size="lg">
            {t.news.cta}
          </Button>
        </div>
      </Container>
    </section>
  );
}
