"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { useLocale } from "@/i18n/LocaleProvider";
import { industryPartners } from "@/data/partners";

function LogoCell({
  name,
  shortName,
  src,
  href,
}: {
  name: string;
  shortName: string;
  src: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      aria-label={`View ${name} partnership`}
      className="group relative flex h-[8.25rem] flex-col items-center justify-center bg-white px-4 transition-[background-color,box-shadow] duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:z-[1] hover:bg-[#fbfcfe] hover:shadow-[0_14px_36px_rgba(0,20,52,0.08)] sm:h-[9rem] sm:px-5 lg:h-[9.5rem]"
    >
      <div className="relative h-11 w-full max-w-[9.5rem] sm:h-12 sm:max-w-[10.5rem] lg:h-[3.25rem] lg:max-w-[11rem]">
        <Image
          src={src}
          alt={name}
          fill
          sizes="192px"
          className="object-contain opacity-70 grayscale transition-[filter,opacity,transform] duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] group-hover:opacity-100 group-hover:grayscale-0"
        />
      </div>
      <p className="mt-3 max-w-[11rem] text-center text-[0.7rem] font-semibold tracking-[0.04em] text-[#5c6b7a] uppercase transition-colors duration-300 group-hover:text-[#001434] sm:text-[0.72rem]">
        {shortName}
      </p>
    </Link>
  );
}

export function TrustedBy() {
  const { t } = useLocale();
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const mq = window.matchMedia("(max-width: 639px)");
    let raf = 0;
    let paused = false;

    const onEnter = () => {
      paused = true;
    };
    const onLeave = () => {
      paused = false;
    };

    track.addEventListener("pointerenter", onEnter);
    track.addEventListener("pointerleave", onLeave);

    const tick = () => {
      if (mq.matches && !paused) {
        track.scrollLeft += 0.55;
        const half = track.scrollWidth / 2;
        if (track.scrollLeft >= half) {
          track.scrollLeft -= half;
        }
      }
      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      track.removeEventListener("pointerenter", onEnter);
      track.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section
      className="bg-white pt-[clamp(2.5rem,4.5vw,4rem)] pb-[clamp(4rem,7vw,6.5rem)]"
      data-reveal
    >
      <Container>
        <div className="mb-10 max-w-[42rem] sm:mb-12 lg:mb-14">
          <div className="eyebrow-row">
            <span className="rule" />
            <p className="kicker text-muted">{t.trustedBy.kicker}</p>
          </div>
          <h2 className="section-title">{t.trustedBy.title}</h2>
          <p className="section-copy mt-3 max-w-[34rem]">
            <Link
              href="/partners"
              className="font-semibold text-[#0096FF] transition-opacity hover:opacity-80"
            >
              Explore all partnerships
            </Link>{" "}
            - deals, investments, and delivery focus for each industry leader.
          </p>
        </div>

        <div className="hidden overflow-hidden rounded-[16px] border border-[#E8EEF5] bg-[#E8EEF5] shadow-[0_8px_32px_rgba(0,20,52,0.04)] sm:block">
          <div className="grid grid-cols-3 gap-px">
            {industryPartners.map((partner) => (
              <LogoCell
                key={partner.slug}
                name={partner.name}
                shortName={partner.shortName}
                src={partner.logo}
                href={`/partners/${partner.slug}`}
              />
            ))}
          </div>
        </div>

        <div className="sm:hidden">
          <div
            ref={trackRef}
            className="te-scroll flex gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {[...industryPartners, ...industryPartners].map((partner, i) => (
              <div
                key={`${partner.slug}-${i}`}
                className="w-[11rem] shrink-0 overflow-hidden rounded-[16px] border border-[#E8EEF5] shadow-[0_6px_22px_rgba(0,20,52,0.04)]"
              >
                <LogoCell
                  name={partner.name}
                  shortName={partner.shortName}
                  src={partner.logo}
                  href={`/partners/${partner.slug}`}
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
