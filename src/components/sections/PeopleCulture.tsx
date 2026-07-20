"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { useLocale } from "@/i18n/LocaleProvider";

const tiles = [
  {
    src: "/images/contact-handshake.png",
    alt: "Teams collaborating on a project",
    className: "col-span-2 row-span-2 min-h-[20rem] lg:min-h-[28rem]",
    caption: "Building teams that deliver under pressure",
  },
  {
    src: "/images/contact-support.png",
    alt: "Customer support specialist",
    className: "min-h-[13rem] lg:min-h-[13.5rem]",
    caption: "Global support, local expertise",
  },
  {
    src: "/images/industry-datacenter.png",
    alt: "Data centre environment",
    className: "min-h-[13rem] lg:min-h-[13.5rem]",
    caption: "Engineers in the field",
  },
  {
    src: "/images/contact-phone.png",
    alt: "Operations coordination",
    className: "col-span-2 min-h-[14rem] lg:min-h-[15rem]",
    caption: "Connected across every market we serve",
  },
] as const;

export function PeopleCulture() {
  const { t } = useLocale();

  return (
    <section className="bg-white pt-12 pb-14 sm:pt-14 sm:pb-16" data-reveal>
      <Container>
        <div className="mb-12 flex flex-col justify-between gap-6 lg:mb-14 sm:flex-row sm:items-end">
          <div className="max-w-[40rem]">
            <div className="eyebrow-row">
              <span className="rule" />
              <p className="kicker text-muted">{t.people.kicker}</p>
            </div>
            <h2 className="section-title">{t.people.title}</h2>
            <p className="section-copy max-w-[34rem]">{t.people.body}</p>
          </div>
          <Link
            href="/careers"
            className="group mb-1 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-secondary transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-x-1.5"
          >
            {t.people.cta}
            <ArrowRight
              className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
              strokeWidth={2.25}
            />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {tiles.map((tile) => (
            <div
              key={tile.src + tile.caption}
              className={`group relative overflow-hidden rounded-[var(--radius)] bg-[#0a0a0a] shadow-[0_2px_8px_rgba(0,20,52,0.06)] ${tile.className}`}
            >
              <Image
                src={tile.src}
                alt={tile.alt}
                fill
                quality={75}
                className="img-zoom object-cover object-center"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/84 via-black/25 to-transparent" />
              <div
                className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                style={{
                  background: "linear-gradient(90deg, #15be40, #0096ff)",
                }}
              />
              <p className="absolute inset-x-0 bottom-0 p-4 text-[0.9375rem] font-semibold leading-snug tracking-[-0.015em] !text-white sm:p-5 sm:text-[1.0625rem]">
                {tile.caption}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
