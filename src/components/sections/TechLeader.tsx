"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";
import { useLocale } from "@/i18n/LocaleProvider";
import { localizeValue } from "@/i18n/localize";
import { optimizedLocalSrc } from "@/lib/media";

const offerings = [
  {
    id: "ups",
    label: "UPS Systems",
    href: "/products/ups-systems",
    image: "/images/industry-ups.png",
    description:
      "Modular and scalable uninterruptible power systems engineered for continuous uptime in data centres, industry, and mission-critical facilities worldwide.",
  },
  {
    id: "storage",
    label: "Battery Energy Storage",
    href: "/products/battery-energy-storage",
    image: "/images/industry-bess.png",
    description:
      "Grid-scale and behind-the-meter battery platforms that stabilize power, cut peak demand, and enable cleaner, more resilient energy supply.",
  },
  {
    id: "telecom",
    label: "Telecom Power",
    href: "/products/telecom-power",
    image: "/images/industry-telecom.png",
    description:
      "Compact, efficient power solutions designed for modern network infrastructure - from tower sites to core facilities that cannot afford downtime.",
  },
  {
    id: "solar",
    label: "Solar Energy",
    href: "/products/solar-energy",
    image: "/images/industry-solar.png",
    description:
      "Engineered solar and hybrid systems that deliver reliable, bankable performance for industrial sites and distributed renewable programs.",
  },
  {
    id: "critical",
    label: "Critical Power",
    href: "/products/critical-power",
    image: "/images/industry-datacenter.png",
    description:
      "End-to-end critical power architectures that protect uptime across hyperscale data centres, healthcare, and high-availability industrial operations.",
  },
  {
    id: "lifecycle",
    label: "Lifecycle Services",
    href: "/services/lifecycle",
    image: "/images/company-building.png",
    description:
      "Monitoring, maintenance, and modernization programs that protect performance and extend asset life across the full power system lifecycle.",
  },
] as const;

type OfferingId = (typeof offerings)[number]["id"];

export function TechLeader() {
  const { locale, t } = useLocale();
  const localizedOfferings = localizeValue(offerings, locale);
  const [activeId, setActiveId] = useState<OfferingId>(offerings[0].id);
  const active =
    localizedOfferings.find((item) => item.id === activeId) ??
    localizedOfferings[0];

  return (
    <section className="bg-white pt-12 pb-14 sm:pt-14 sm:pb-16" data-reveal>
      <Container>
        <div className="max-w-[48rem]">
          <div className="eyebrow-row">
            <span className="rule" />
            <p className="kicker text-muted">{t.techLeader.kicker}</p>
          </div>
          <h2 className="section-title max-w-[40rem]">
            {t.techLeader.title}
          </h2>
          <p className="section-copy max-w-[38rem]">{t.techLeader.body}</p>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:mt-14 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] lg:gap-12 xl:gap-14">
          <ul
            className="flex flex-col border-t border-[#ececec]"
            role="tablist"
          >
            {localizedOfferings.map((item) => {
              const isActive = item.id === activeId;
              return (
                <li key={item.id} role="presentation" className="border-b border-[#f0f0f0]">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(item.id)}
                    className={cn(
                      "flex w-full items-center gap-3 py-3.5 text-left text-[1.0625rem] transition-[transform,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-x-1.5 sm:text-[1.125rem]",
                      isActive
                        ? "font-semibold text-primary"
                        : "font-medium text-[#9a9a9a] hover:text-primary/70"
                    )}
                  >
                    <ArrowRight
                      className={cn(
                        "size-3.5 shrink-0 transition-opacity duration-300",
                        isActive ? "opacity-100 text-secondary" : "opacity-0"
                      )}
                      strokeWidth={2.25}
                    />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="relative min-h-[26rem] w-full overflow-hidden rounded-[var(--radius)] bg-[#0a0a0a] shadow-[0_2px_8px_rgba(0,20,52,0.06)] sm:min-h-[34rem] lg:min-h-[40rem] xl:min-h-[42rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={optimizedLocalSrc(active.image)}
                  alt={active.label}
                  fill
                  quality={75}
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-black/58 via-transparent to-transparent" />

            <div className="absolute inset-x-0 bottom-0 bg-[rgba(12,12,12,0.56)] px-6 py-6 backdrop-blur-md sm:px-8 sm:py-7">
              <div
                className="absolute inset-x-0 top-0 h-1"
                style={{
                  background: "linear-gradient(90deg, #15be40, #0096ff)",
                }}
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id + "-copy"}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="kicker !text-white/60">{t.techLeader.badge}</p>
                  <Link
                    href={active.href}
                    className="mt-2.5 inline-block text-[1.25rem] font-semibold tracking-[-0.025em] !text-white transition-opacity duration-300 hover:opacity-90 sm:text-[1.375rem]"
                  >
                    {active.label}
                  </Link>
                  <p className="mt-3.5 max-w-[40rem] text-[0.9375rem] leading-[1.65] !text-white/88 sm:text-[1rem]">
                    {active.description}
                  </p>
                  <Link
                    href={active.href}
                    className="mt-5 inline-flex items-center gap-2 text-[0.875rem] font-semibold !text-white transition-transform duration-300 hover:translate-x-1"
                    aria-label={`${t.techLeader.learnMore} ${active.label}`}
                  >
                    {t.techLeader.learnMore}
                    <span className="sr-only"> {active.label}</span>
                    <ArrowRight className="size-4" strokeWidth={2.25} />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
