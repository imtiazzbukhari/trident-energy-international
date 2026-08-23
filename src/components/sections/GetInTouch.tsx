"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { contactCards } from "@/data/sitemap";
import { useLocale } from "@/i18n/LocaleProvider";
import { optimizedLocalSrc } from "@/lib/media";

export function GetInTouch() {
  const { t } = useLocale();
  const cards = [
    {
      ...contactCards[0],
      title: t.contact.cards.person.title,
      linkLabel: t.contact.cards.person.link,
    },
    {
      ...contactCards[1],
      title: t.contact.cards.phone.title,
      linkLabel: t.contact.cards.phone.link,
    },
    {
      ...contactCards[2],
      title: t.contact.cards.partner.title,
      linkLabel: t.contact.cards.partner.link,
    },
  ];

  return (
    <section className="bg-white pt-12 pb-[clamp(4.5rem,7.5vw,7rem)] sm:pt-14" data-reveal>
      <Container>
        <div className="mb-12 max-w-[36rem] lg:mb-14">
          <div className="eyebrow-row">
            <span className="rule" />
            <p className="kicker text-muted">{t.contact.kicker}</p>
          </div>
          <h2 className="section-title">{t.contact.title}</h2>
          <p className="section-copy max-w-[30rem]">{t.contact.body}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              data-reveal-card
              className="group card-lift flex flex-col overflow-hidden rounded-[var(--radius)] border border-[#e8e8e8] bg-white shadow-[0_1px_2px_rgba(0,20,52,0.04)] transition-[border-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-secondary/50"
            >
              <div className="media-frame relative aspect-[16/10] !rounded-none !shadow-none">
                <Image
                  src={optimizedLocalSrc(card.image)}
                  alt={card.title}
                  fill
                  quality={75}
                  className="img-zoom object-cover object-center"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/28 via-transparent to-transparent" />
                <div
                  className="absolute inset-x-0 bottom-0 z-10 h-1 origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  style={{
                    background: "linear-gradient(90deg, #15be40, #0096ff)",
                  }}
                />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-6 px-5 py-6 sm:px-6 sm:py-7">
                <h3 className="max-w-[14rem] text-[1.1875rem] font-semibold leading-snug tracking-[-0.025em] text-primary">
                  {card.title}
                </h3>
                <span className="inline-flex items-center gap-2 text-[0.875rem] font-semibold text-secondary">
                  {card.linkLabel}
                  <ArrowRight
                    className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={2.25}
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
