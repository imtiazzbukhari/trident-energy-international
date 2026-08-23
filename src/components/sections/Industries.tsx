"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { industries as fallbackIndustries } from "@/data/sitemap";
import { useLocale } from "@/i18n/LocaleProvider";
import type { CollectionItem } from "@/cms/types";
import { optimizedLocalSrc } from "@/lib/media";

type IndustryCard = {
  title: string;
  description: string;
  image: string;
  href: string;
};

export function Industries({
  cmsItems,
}: {
  cmsItems?: CollectionItem[] | null;
}) {
  const { t } = useLocale();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const itemCopy = t.industries.items as Record<
    string,
    { title: string; description: string }
  >;

  const industries: IndustryCard[] =
    cmsItems && cmsItems.length > 0
      ? cmsItems.map((item) => ({
          title: item.title,
          description: item.description,
          image: item.image,
          href: item.href || `/industries/${item.slug}`,
        }))
      : fallbackIndustries.map((item) => ({ ...item }));

  const scroll = (dir: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = (card?.offsetWidth ?? 360) + 16;
    el.scrollBy({ left: dir === "left" ? -step : step, behavior: "smooth" });
  };

  return (
    <section className="bg-white pt-14 pb-10 sm:pt-16 sm:pb-12 lg:pt-20" data-reveal>
      <Container>
        <div className="mb-12 flex items-end justify-between gap-8 lg:mb-14">
          <div className="min-w-0 max-w-[46rem] flex-1">
            <div className="eyebrow-row">
              <span className="rule" />
              <p className="kicker text-muted">{t.industries.kicker}</p>
            </div>
            <h2 className="section-title max-w-[40rem]">
              {t.industries.title}
            </h2>
            <p className="section-copy max-w-[36rem]">{t.industries.body}</p>
          </div>
          <div className="mb-1 hidden shrink-0 items-center gap-3 sm:flex">
            <button
              type="button"
              onClick={() => scroll("left")}
              className="inline-flex size-11 items-center justify-center rounded-[var(--radius)] border border-[#e5e5e5] text-primary shadow-[0_1px_2px_rgba(0,20,52,0.04)] transition-[border-color,color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-secondary hover:text-secondary hover:shadow-[0_6px_16px_rgba(0,150,255,0.12)]"
              aria-label="Previous industries"
            >
              <ArrowLeft className="size-5" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              className="inline-flex size-11 items-center justify-center rounded-[var(--radius)] border border-[#e5e5e5] text-primary shadow-[0_1px_2px_rgba(0,20,52,0.04)] transition-[border-color,color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-secondary hover:text-secondary hover:shadow-[0_6px_16px_rgba(0,150,255,0.12)]"
              aria-label="Next industries"
            >
              <ArrowRight className="size-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </Container>

      <div ref={scrollerRef} className="scroll-x overflow-x-auto">
        <div
          className="flex w-max gap-4"
          style={{ paddingInline: "var(--rail)" }}
        >
          {industries.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-card
              className="group card-lift relative flex h-[32rem] w-[78vw] max-w-[20.5rem] shrink-0 flex-col justify-end overflow-hidden rounded-[var(--radius)] bg-[#0a0a0a] shadow-[0_2px_8px_rgba(0,20,52,0.06)] sm:h-[36rem] sm:w-[23rem] sm:max-w-none lg:h-[40rem] lg:w-[24.5rem]"
            >
              <Image
                src={optimizedLocalSrc(item.image)}
                alt={item.title}
                fill
                quality={75}
                className="img-zoom object-cover object-center"
                sizes="420px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/40 to-black/10" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent" />

              <div
                className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                style={{
                  background: "linear-gradient(90deg, #15be40, #0096ff)",
                }}
              />

              <div className="relative z-10 p-6 sm:p-8">
                <p className="kicker !text-white/55">{t.industries.badge}</p>
                <h3 className="mt-2.5 text-[1.5rem] font-semibold leading-tight tracking-[-0.025em] !text-white sm:text-[1.625rem]">
                  {itemCopy[item.title]?.title ?? item.title}
                </h3>
                <p className="mt-3.5 max-w-[18rem] text-[0.9375rem] leading-[1.65] !text-white/82">
                  {itemCopy[item.title]?.description ?? item.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-[0.875rem] font-semibold !text-white">
                  {t.common.discover}
                  <ArrowRight
                    className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={2.25}
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <Container className="mt-12">
        <Button href="/industries" variant="secondary" arrow size="lg">
          {t.industries.cta}
        </Button>
      </Container>
    </section>
  );
}
