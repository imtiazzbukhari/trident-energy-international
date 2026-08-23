import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import {
  getAllPartnerSlugs,
  getIndustryPartner,
  industryPartners,
} from "@/data/partners";
import { buildPageMetadata } from "@/lib/seo";
import {
  BreadcrumbJsonLd,
  WebPageJsonLd,
} from "@/components/seo/JsonLd";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllPartnerSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const partner = getIndustryPartner(slug);
  if (!partner) return { title: "Partner", robots: { index: false, follow: false } };
  return buildPageMetadata(
    {
      metaTitle: `${partner.name} | Partners`,
      metaDescription: partner.summary,
      title: partner.name,
      image: "/images/company-building.png",
    },
    `/partners/${partner.slug}`
  );
}

export default async function PartnerDetailPage({ params }: Params) {
  const { slug } = await params;
  const partner = getIndustryPartner(slug);
  if (!partner) notFound();

  const others = industryPartners.filter((p) => p.slug !== partner.slug).slice(0, 3);

  return (
    <>
      <WebPageJsonLd
        path={`/partners/${partner.slug}`}
        title={partner.name}
        description={partner.summary}
        image="/images/company-building.png"
      />
      <BreadcrumbJsonLd
        items={buildBreadcrumbItems(`/partners/${partner.slug}`, partner.name)}
      />
      <section className="relative isolate mt-16 overflow-hidden bg-dark lg:mt-[4.25rem]">
        <div className="relative flex h-[min(58svh,32rem)] min-h-[22rem] items-end">
          <Image
            src="/images/company-building.png"
            alt=""
            fill
            priority
            quality={75}
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="hero-overlay absolute inset-0" />
          <Container className="relative z-10 w-full pb-10 sm:pb-12">
            <FadeIn>
              <Link
                href="/partners"
                className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-white/75 transition-colors hover:text-white"
              >
                <ArrowLeft className="size-3.5" />
                All partners
              </Link>
              <div className="eyebrow-row mb-4">
                <span className="rule" />
                <p className="kicker text-white/85">{partner.region}</p>
              </div>
              <h1 className="display max-w-[18ch] text-white">{partner.name}</h1>
              <p className="mt-5 max-w-[36rem] text-[1.0625rem] leading-[1.6] text-white/90">
                {partner.summary}
              </p>
            </FadeIn>
          </Container>
        </div>
      </section>

      <section className="bg-white py-[clamp(3.5rem,6vw,5.5rem)]">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_18rem] lg:gap-14">
            <div>
              <FadeIn>
                <div className="mb-8 flex h-24 items-center rounded-[16px] border border-[#E8EEF5] bg-[#fbfcfe] px-6">
                  <div className="relative h-14 w-48 max-w-full">
                    <Image
                      src={partner.logo}
                      alt={partner.name}
                      fill
                      className="object-contain object-left"
                      sizes="220px"
                    />
                  </div>
                </div>
                <p className="kicker text-muted">About the partner</p>
                <h2 className="section-title mt-2">Partnership overview</h2>
                <p className="section-copy mt-4 max-w-[42rem]">{partner.about}</p>
                <p className="section-copy mt-4 max-w-[42rem]">
                  {partner.relationship}
                </p>
              </FadeIn>

              <div className="mt-12 grid gap-8 md:grid-cols-2">
                <FadeIn delay={0.05}>
                  <div className="rounded-[16px] border border-[#E8EEF5] p-6 sm:p-7">
                    <p className="kicker text-muted">Deals</p>
                    <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-[#001434]">
                      Key engagements
                    </h3>
                    <ul className="mt-5 space-y-5">
                      {partner.deals.map((deal) => (
                        <li key={deal.title}>
                          <p className="font-semibold text-[#001434]">{deal.title}</p>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#5c6b7a]">
                            {deal.detail}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </FadeIn>
                <FadeIn delay={0.1}>
                  <div className="rounded-[16px] border border-[#E8EEF5] p-6 sm:p-7">
                    <p className="kicker text-muted">Investments</p>
                    <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-[#001434]">
                      Capability focus
                    </h3>
                    <ul className="mt-5 space-y-5">
                      {partner.investments.map((item) => (
                        <li key={item.title}>
                          <p className="font-semibold text-[#001434]">{item.title}</p>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#5c6b7a]">
                            {item.detail}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </FadeIn>
              </div>
            </div>

            <aside className="space-y-5 lg:pt-2">
              <div className="rounded-[16px] border border-[#E8EEF5] bg-[#fbfcfe] p-5">
                <p className="kicker text-muted">Sector</p>
                <p className="mt-2 font-semibold text-[#001434]">{partner.sector}</p>
                <p className="kicker mt-4 text-muted">Region</p>
                <p className="mt-2 font-semibold text-[#001434]">{partner.region}</p>
                <p className="kicker mt-4 text-muted">Focus areas</p>
                <ul className="mt-3 space-y-2">
                  {partner.focus.map((item) => (
                    <li
                      key={item}
                      className="text-sm font-medium text-[#334155]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <Button href="/contact" className="w-full">
                Discuss a partnership
              </Button>
            </aside>
          </div>
        </Container>
      </section>

      {others.length > 0 ? (
        <section className="border-t border-[#e8eef5] bg-white py-[clamp(3rem,5vw,4.5rem)]">
          <Container>
            <div className="mb-8 flex items-end justify-between gap-4">
              <h2 className="section-title">More partners</h2>
              <Link
                href="/partners"
                aria-label="View all partners"
                className="hidden text-sm font-semibold text-[#0096FF] sm:inline-flex sm:items-center sm:gap-1"
              >
                View all <ArrowRight className="size-3.5" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {others.map((item) => (
                <Link
                  key={item.slug}
                  href={`/partners/${item.slug}`}
                  className="group rounded-[16px] border border-[#E8EEF5] p-5 transition hover:shadow-[0_10px_28px_rgba(0,20,52,0.06)]"
                >
                  <div className="relative mb-4 h-12 w-full max-w-[9rem]">
                    <Image
                      src={item.logo}
                      alt=""
                      fill
                      className="object-contain object-left opacity-80 grayscale transition group-hover:opacity-100 group-hover:grayscale-0"
                      sizes="160px"
                    />
                  </div>
                  <p className="font-semibold text-[#001434]">{item.shortName}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-[#5c6b7a]">
                    {item.summary}
                  </p>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </>
  );
}
