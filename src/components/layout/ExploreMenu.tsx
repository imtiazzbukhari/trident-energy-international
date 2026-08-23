"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/cn";
import { useLocale } from "@/i18n/LocaleProvider";
import { localizeValue } from "@/i18n/localize";

type PanelId = "what" | "industries" | "products" | "about" | "contact";

const industryLinks = [
  { label: "Data Centres", href: "/industries/data-centres" },
  { label: "Telecommunications", href: "/industries/telecommunications" },
  { label: "Manufacturing", href: "/industries/manufacturing" },
  { label: "Healthcare", href: "/industries/healthcare" },
  { label: "Utilities", href: "/industries/utilities" },
  { label: "Battery Storage", href: "/industries/battery-storage" },
  { label: "Solar & Renewables", href: "/industries/solar-energy" },
  { label: "Critical Power", href: "/industries/critical-power" },
  { label: "Industrial Power", href: "/solutions/industrial-power" },
  { label: "Mission-Critical Sites", href: "/solutions/mission-critical" },
  { label: "Telecom Networks", href: "/solutions/telecom-networks" },
  { label: "Renewable Integration", href: "/solutions/renewable-integration" },
];

const productGroups = [
  {
    title: "UPS Systems",
    href: "/products/ups-systems",
    links: [
      { label: "Modular UPS", href: "/products/ups-systems" },
      { label: "Enterprise UPS", href: "/products/ups-systems" },
      { label: "Critical Power", href: "/products/critical-power" },
    ],
  },
  {
    title: "Energy Storage",
    href: "/products/battery-energy-storage",
    links: [
      { label: "Battery Energy Storage", href: "/products/battery-energy-storage" },
      { label: "Hybrid Systems", href: "/products/solar-energy" },
      { label: "Peak Management", href: "/products/battery-energy-storage" },
    ],
  },
  {
    title: "Telecom Power",
    href: "/products/telecom-power",
    links: [
      { label: "Tower Power", href: "/products/telecom-power" },
      { label: "Network Sites", href: "/products/telecom-power" },
      { label: "Edge Power", href: "/products/telecom-power" },
    ],
  },
  {
    title: "Solar Energy",
    href: "/products/solar-energy",
    links: [
      { label: "Industrial Solar", href: "/products/solar-energy" },
      { label: "Hybrid Plants", href: "/products/solar-energy" },
      { label: "Renewable Integration", href: "/solutions/renewable-integration" },
    ],
  },
  {
    title: "Services",
    href: "/services",
    links: [
      { label: "Engineering & Design", href: "/services/engineering" },
      { label: "Installation", href: "/services/installation" },
      { label: "Lifecycle Services", href: "/services/lifecycle" },
    ],
  },
  {
    title: "Solutions",
    href: "/solutions",
    links: [
      { label: "Data Centres", href: "/solutions/data-centres" },
      { label: "Industrial Power", href: "/solutions/industrial-power" },
      { label: "Mission-Critical", href: "/solutions/mission-critical" },
    ],
  },
];

const footerLinks = [
  { label: "News & Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

/** Slight forward nudge on hover - all menu buttons/links */
const hoverMove =
  "transition-[transform,color] duration-200 ease-out hover:translate-x-1.5";

interface ExploreMenuProps {
  open: boolean;
  onClose: () => void;
}

export function ExploreMenu({ open, onClose }: ExploreMenuProps) {
  const [active, setActive] = useState<PanelId>("what");
  const { locale, t } = useLocale();
  const localizedFooterLinks = localizeValue(footerLinks, locale);

  const primaryNav: { id: PanelId; label: string }[] = [
    { id: "what", label: t.explore.whatWeDo },
    { id: "industries", label: t.explore.industriesWePower },
    { id: "products", label: t.explore.productsServices },
    { id: "about", label: t.explore.aboutTrident },
    { id: "contact", label: t.explore.contactTrident },
  ];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open) setActive("what");
  }, [open]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex flex-col bg-white"
          id="explore-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t.header.explore}
        >
          {/* Top bar - distinct from site header via full-width divider */}
          <div className="relative shrink-0">
            <div className="flex h-16 items-center justify-between px-[var(--rail)] lg:h-[4.25rem]">
              <Logo variant="color" onClick={onClose} />
              <button
                type="button"
                onClick={onClose}
                className="inline-flex size-11 items-center justify-center text-primary transition-opacity hover:opacity-70"
                aria-label={t.explore.close}
              >
                <X className="size-6" strokeWidth={1.5} />
              </button>
            </div>
            <div className="h-px w-full bg-[#e5e5e5]" />
          </div>

          {/* Body */}
          <div className="flex min-h-0 flex-1 overflow-hidden px-[var(--rail)] pt-6 lg:pt-8">
            <div className="grid min-h-0 w-full grid-cols-1 gap-10 lg:grid-cols-[minmax(14rem,22rem)_minmax(0,1fr)] lg:gap-16 xl:gap-20">
              {/* Left primary nav - top aligned */}
              <nav
                className="flex flex-col justify-start gap-1 pt-2 pb-4 lg:pt-4 lg:pb-10"
                aria-label={t.header.explore}
              >
                {primaryNav.map((item) => {
                  const isActive = item.id === active;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActive(item.id)}
                      className={cn(
                        "flex items-center gap-3 py-3 text-left text-[1.35rem] sm:text-[1.5rem] lg:text-[1.65rem]",
                        hoverMove,
                        isActive
                          ? "font-semibold text-primary"
                          : "font-normal text-[#9a9a9a] hover:text-primary/70"
                      )}
                    >
                      <ArrowRight
                        className={cn(
                          "size-4 shrink-0 transition-opacity",
                          isActive ? "opacity-100" : "opacity-0"
                        )}
                        strokeWidth={2.25}
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>

              {/* Right dynamic panel */}
              <div className="min-h-0 overflow-y-auto pt-2 pb-8 lg:pt-4 lg:pb-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28 }}
                  >
                    {active === "what" ? <WhatWeDoPanel onNavigate={onClose} /> : null}
                    {active === "industries" ? (
                      <IndustriesPanel onNavigate={onClose} />
                    ) : null}
                    {active === "products" ? (
                      <ProductsPanel onNavigate={onClose} />
                    ) : null}
                    {active === "about" ? <AboutPanel onNavigate={onClose} /> : null}
                    {active === "contact" ? (
                      <ContactPanel onNavigate={onClose} />
                    ) : null}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Bottom links */}
          <div className="shrink-0">
            <div className="h-px w-full bg-[#e5e5e5]" />
            <div className="px-[var(--rail)] py-5">
              <nav className="flex flex-wrap gap-x-8 gap-y-2">
                {localizedFooterLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    className={cn(
                      "inline-block text-[0.9375rem] text-primary/70 hover:text-primary",
                      hoverMove
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function WhatWeDoPanel({ onNavigate }: { onNavigate: () => void }) {
  const highlights = [
    {
      href: "/solutions",
      image: "/images/industry-datacenter.png",
      eyebrow: "Solutions",
      title: "Critical power",
      desc: "Architectures that protect uptime for data centres and industry.",
      position: "object-[center_45%]",
    },
    {
      href: "/products/battery-energy-storage",
      image: "/images/industry-bess.png",
      eyebrow: "Technology",
      title: "Energy storage",
      desc: "Battery platforms that stabilize power and enable cleaner energy.",
      position: "object-[center_40%]",
    },
    {
      href: "/about",
      image: "/images/company-building.png",
      eyebrow: "Company",
      title: "Engineering excellence",
      desc: "Global teams designing and supporting mission-critical systems.",
      position: "object-[center_30%]",
    },
  ] as const;

  const quickLinks = [
    { label: "UPS Systems", href: "/products/ups-systems" },
    { label: "Telecom Power", href: "/products/telecom-power" },
    { label: "Solar Energy", href: "/products/solar-energy" },
    { label: "Lifecycle Services", href: "/services/lifecycle" },
  ] as const;

  return (
    <div className="max-w-5xl lg:pt-1">
      <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-muted sm:text-[1.0625rem]">
        At Trident Energy International, we engineer critical power, storage, and
        renewable systems so industries run at high performance - efficient,
        productive, and always on.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3 sm:gap-5">
        {highlights.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-label={`Learn more about ${item.title}`}
            className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden bg-[#f0f0f0] sm:aspect-[3/4]"
          >
            <Image
              src={item.image}
              alt=""
              fill
              quality={75}
              className={cn(
                "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]",
                item.position
              )}
              sizes="(max-width: 768px) 100vw, 28vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
            <div
              className="absolute inset-x-0 bottom-0 h-1 opacity-90"
              style={{
                background: "linear-gradient(90deg, #15be40, #0096ff)",
              }}
            />
            <div className="relative z-10 p-5 sm:p-6">
              <p className="text-[0.6875rem] font-semibold tracking-[0.14em] uppercase !text-white/70">
                {item.eyebrow}
              </p>
              <p className="mt-1.5 text-[1.25rem] font-semibold leading-snug !text-white">
                {item.title}
              </p>
              <p className="mt-2 max-w-[16rem] text-[0.8125rem] leading-relaxed !text-white/80">
                {item.desc}
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-[0.875rem] font-semibold !text-white">
                Learn more
                <ArrowRight
                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2.25}
                />
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 border-t border-[#ececec] pt-6">
        <p className="mb-4 text-[0.6875rem] font-semibold tracking-[0.14em] text-muted uppercase">
          Explore capabilities
        </p>
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {quickLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={onNavigate}
                className={cn(
                  "group inline-flex items-center gap-2 text-[1rem] font-medium text-primary hover:text-secondary",
                  hoverMove
                )}
              >
                <ArrowRight
                  className="size-3.5 text-secondary opacity-0 transition-opacity group-hover:opacity-100"
                  strokeWidth={2.25}
                />
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function IndustriesPanel({ onNavigate }: { onNavigate: () => void }) {
  const { locale, t } = useLocale();
  const links = localizeValue(industryLinks, locale);
  const cols = [links.slice(0, 4), links.slice(4, 8), links.slice(8)];

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(15rem,18rem)] lg:gap-14 lg:pt-1">
      <div>
        <p className="mb-7 max-w-md text-[0.9375rem] leading-relaxed text-muted">
          {localizeValue(
            "Engineered power for the industries that cannot afford downtime.",
            locale
          )}
        </p>
        <div className="grid gap-x-10 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
          {cols.map((col, i) => (
            <ul key={i} className="border-t border-[#ececec] pt-1">
              {col.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    onClick={onNavigate}
                    className={cn(
                      "group flex items-center gap-2.5 border-b border-[#f0f0f0] py-3.5 text-[1.0625rem] font-medium tracking-[-0.01em] text-primary",
                      "transition-[transform,color] duration-200 ease-out hover:translate-x-1.5 hover:text-secondary"
                    )}
                  >
                    <ArrowRight
                      className="size-3.5 shrink-0 text-secondary opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      strokeWidth={2.25}
                    />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
        <Link
          href="/industries"
          onClick={onNavigate}
          className={cn(
            "mt-8 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-secondary",
            hoverMove
          )}
        >
          {t.industries.cta}
          <ArrowRight className="size-3.5" strokeWidth={2.25} />
        </Link>
      </div>

      <aside className="hidden lg:flex lg:flex-col">
        <Link
          href="/industries/data-centres"
          onClick={onNavigate}
          className="group relative aspect-[4/3] overflow-hidden bg-[#f0f0f0]"
        >
          <Image
            src="/images/industry-ups.png"
            alt=""
            fill
            quality={75}
            className="object-cover object-[center_40%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            sizes="360px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
          <div
            className="absolute inset-x-0 bottom-0 h-1"
            style={{
              background: "linear-gradient(90deg, #15be40, #0096ff)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 p-5">
            <p className="text-[0.6875rem] font-semibold tracking-[0.14em] uppercase !text-white/75">
              Featured
            </p>
            <p className="mt-1 text-[1.125rem] font-semibold leading-snug !text-white">
              Critical power for industry
            </p>
          </div>
        </Link>
      </aside>
    </div>
  );
}

function ProductsPanel({ onNavigate }: { onNavigate: () => void }) {
  const { locale } = useLocale();
  const groups = localizeValue(productGroups, locale);

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,20rem)] lg:gap-12">
      <div className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
        {groups.map((group) => (
          <div key={group.title}>
            <Link
              href={group.href}
              onClick={onNavigate}
              className={cn(
                "group inline-flex items-center gap-2 text-[1.0625rem] font-semibold text-primary hover:text-secondary",
                hoverMove
              )}
            >
              {group.title}
              <ArrowRight className="size-3.5" />
            </Link>
            <ul className="mt-3 space-y-2">
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={onNavigate}
                    className={cn(
                      "inline-block text-[0.9375rem] text-primary/65 hover:text-secondary",
                      hoverMove
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <aside className="flex flex-col">
        <div className="group relative mb-6 aspect-[4/3] overflow-hidden bg-[#f0f0f0]">
          <Image
            src="/images/company-building.png"
            alt=""
            fill
            quality={75}
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            sizes="360px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/5" />
          <div
            className="absolute inset-x-0 bottom-0 h-1"
            style={{
              background: "linear-gradient(90deg, #15be40, #0096ff)",
            }}
          />
        </div>
        <h3 className="text-[1.25rem] font-semibold tracking-[-0.01em] text-primary">
          Explore Trident
        </h3>
        <p className="mt-2 max-w-[18rem] text-[0.9375rem] leading-relaxed text-muted">
          Looking for the right power solution? Let our team help you find it.
        </p>
        <Link
          href="/contact"
          onClick={onNavigate}
          className={cn(
            "mt-5 inline-flex h-11 w-fit items-center justify-center gap-2 rounded-full px-6 text-[0.9375rem] font-semibold !text-[#1f1f1f]",
            "transition-transform duration-200 ease-out hover:translate-x-1.5",
            "[&_svg]:!text-[#1f1f1f]"
          )}
          style={{
            border: "1.5px solid transparent",
            backgroundImage:
              "linear-gradient(#ffffff, #ffffff), linear-gradient(90deg, #15be40, #0096ff)",
            backgroundOrigin: "border-box",
            backgroundClip: "padding-box, border-box",
          }}
        >
          Contact us
          <ArrowRight className="size-4" strokeWidth={2.25} />
        </Link>
      </aside>
    </div>
  );
}

function AboutPanel({ onNavigate }: { onNavigate: () => void }) {
  const aboutItems = [
    {
      label: "About Trident",
      href: "/about",
      desc: "Who we are and how we engineer critical power worldwide.",
    },
    {
      label: "Sustainability",
      href: "/sustainability",
      desc: "Building cleaner, more efficient energy infrastructure.",
    },
    {
      label: "Careers",
      href: "/careers",
      desc: "Join teams delivering uptime for industries that cannot pause.",
    },
    {
      label: "News & Insights",
      href: "/insights",
      desc: "Perspectives on power, storage, and digital engineering.",
    },
    {
      label: "Financial results",
      href: "/insights/results",
      desc: "Latest performance highlights and investor updates.",
    },
  ] as const;

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,20rem)] lg:gap-14 lg:pt-1">
      <div>
        <p className="mb-7 max-w-lg text-[0.9375rem] leading-relaxed text-muted">
          Trident Energy International designs, deploys, and supports
          mission-critical power architectures across more than 40 markets.
        </p>
        <ul className="border-t border-[#ececec]">
          {aboutItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                className="group flex items-start gap-3 border-b border-[#f0f0f0] py-4 transition-[transform,color] duration-200 ease-out hover:translate-x-1.5"
              >
                <ArrowRight
                  className="mt-1 size-3.5 shrink-0 text-secondary opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  strokeWidth={2.25}
                />
                <span>
                  <span className="block text-[1.125rem] font-semibold tracking-[-0.01em] text-primary group-hover:text-secondary">
                    {item.label}
                  </span>
                  <span className="mt-1 block max-w-md text-[0.875rem] leading-relaxed text-muted">
                    {item.desc}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <aside className="flex flex-col">
        <Link
          href="/about"
          onClick={onNavigate}
          className="group relative aspect-[4/3] overflow-hidden bg-[#f0f0f0]"
        >
          <Image
            src="/images/company-building.png"
            alt=""
            fill
            quality={75}
            className="object-cover object-[center_30%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            sizes="360px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
          <div
            className="absolute inset-x-0 bottom-0 h-1"
            style={{
              background: "linear-gradient(90deg, #15be40, #0096ff)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 p-5">
            <p className="text-[0.6875rem] font-semibold tracking-[0.14em] uppercase !text-white/75">
              Company
            </p>
            <p className="mt-1 text-[1.125rem] font-semibold leading-snug !text-white">
              Engineering excellence
            </p>
          </div>
        </Link>
        <Link
          href="/about"
          onClick={onNavigate}
          className={cn(
            "mt-6 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-secondary",
            hoverMove
          )}
        >
          More about Trident
          <ArrowRight className="size-3.5" strokeWidth={2.25} />
        </Link>
      </aside>
    </div>
  );
}

function ContactPanel({ onNavigate }: { onNavigate: () => void }) {
  const contactItems = [
    {
      title: "Contact the right person",
      href: "/contact",
      image: "/images/contact-support.png",
      label: "Find a contact",
      desc: "Reach the specialist who can help with your project.",
    },
    {
      title: "Call Trident Energy",
      href: "/contact/phone",
      image: "/images/contact-phone.png",
      label: "View phone numbers",
      desc: "Speak directly with our regional support teams.",
    },
    {
      title: "Partner with us",
      href: "/contact/partners",
      image: "/images/contact-handshake.png",
      label: "Start a conversation",
      desc: "Explore channel, OEM, and project partnerships.",
    },
    {
      title: "Careers",
      href: "/careers",
      image: "/images/contact-support.png",
      label: "Explore careers",
      desc: "Build systems that keep critical industries online.",
    },
  ] as const;

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,20rem)] lg:gap-14 lg:pt-1">
      <div>
        <p className="mb-7 max-w-lg text-[0.9375rem] leading-relaxed text-muted">
          Whether you need engineering support, a local contact, or a
          partnership conversation - we are ready to help.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          {contactItems.map((card) => (
            <Link
              key={card.href + card.title}
              href={card.href}
              onClick={onNavigate}
              className="group flex flex-col overflow-hidden border border-[#e8e8e8] bg-white transition-[transform,border-color] duration-200 ease-out hover:translate-x-1 hover:border-secondary"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#f0f0f0]">
                <Image
                  src={card.image}
                  alt=""
                  fill
                  quality={75}
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  sizes="280px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                <div
                  className="absolute inset-x-0 bottom-0 h-0.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  style={{
                    background: "linear-gradient(90deg, #15be40, #0096ff)",
                  }}
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-[1.0625rem] font-semibold tracking-[-0.01em] text-primary">
                  {card.title}
                </h3>
                <p className="mt-2 flex-1 text-[0.8125rem] leading-relaxed text-muted">
                  {card.desc}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-[0.875rem] font-semibold text-secondary">
                  {card.label}
                  <ArrowRight
                    className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={2.25}
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <aside className="flex flex-col">
        <div className="group relative aspect-[4/3] overflow-hidden bg-[#f0f0f0]">
          <Image
            src="/images/contact-handshake.png"
            alt=""
            fill
            quality={75}
            className="object-cover object-[center_35%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            sizes="360px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
          <div
            className="absolute inset-x-0 bottom-0 h-1"
            style={{
              background: "linear-gradient(90deg, #15be40, #0096ff)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 p-5">
            <p className="text-[0.6875rem] font-semibold tracking-[0.14em] uppercase !text-white/75">
              Get in touch
            </p>
            <p className="mt-1 text-[1.125rem] font-semibold leading-snug !text-white">
              Talk to Trident
            </p>
          </div>
        </div>
        <p className="mt-5 text-[0.9375rem] leading-relaxed text-muted">
          Looking for the right power solution? Our team can guide the next
          step.
        </p>
        <Link
          href="/contact"
          onClick={onNavigate}
          className={cn(
            "mt-5 inline-flex h-11 w-fit items-center justify-center gap-2 rounded-full px-6 text-[0.9375rem] font-semibold !text-[#1f1f1f]",
            "transition-transform duration-200 ease-out hover:translate-x-1.5",
            "[&_svg]:!text-[#1f1f1f]"
          )}
          style={{
            border: "1.5px solid transparent",
            backgroundImage:
              "linear-gradient(#ffffff, #ffffff), linear-gradient(90deg, #15be40, #0096ff)",
            backgroundOrigin: "border-box",
            backgroundClip: "padding-box, border-box",
          }}
        >
          Contact us
          <ArrowRight className="size-4" strokeWidth={2.25} />
        </Link>
      </aside>
    </div>
  );
}
