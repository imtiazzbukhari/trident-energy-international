import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Container } from "@/components/ui/Container";
import { industryPartners } from "@/data/partners";
import { buildPageMetadata } from "@/lib/seo";
import {
  BreadcrumbJsonLd,
  WebPageJsonLd,
} from "@/components/seo/JsonLd";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata: Metadata = buildPageMetadata(
  {
    metaTitle: "Partners | Trusted Industry Leaders",
    metaDescription:
      "Explore Trident Energy partnerships with industry leaders across government, utilities, telecom, and municipal infrastructure - including deals, investments, and focus areas.",
    title: "Trusted by industry leaders",
    image: "/images/contact-handshake.png",
  },
  "/partners"
);

export default function PartnersPage() {
  return (
    <>
      <WebPageJsonLd
        path="/partners"
        title="Trusted by industry leaders"
        description="Explore Trident Energy partnerships with industry leaders across government, utilities, telecom, and municipal infrastructure - including deals, investments, and focus areas."
        image="/images/contact-handshake.png"
      />
      <BreadcrumbJsonLd
        items={buildBreadcrumbItems("/partners", "Partners")}
      />
      <section className="relative isolate mt-16 overflow-hidden bg-dark lg:mt-[4.25rem]">
        <div className="relative flex h-[min(58svh,32rem)] min-h-[22rem] items-end">
          <Image
            src="/images/contact-handshake.png"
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
              <div className="eyebrow-row mb-4">
                <span className="rule" />
                <p className="kicker text-white/85">Partners</p>
              </div>
              <h1 className="display max-w-[16ch] text-white">
                Trusted by industry leaders
              </h1>
              <p className="mt-5 max-w-[36rem] text-[1.0625rem] leading-[1.6] text-white/90">
                Learn how Trident Energy works with governments, utilities, telecom
                operators, and municipal partners - and explore deals, investments,
                and delivery focus for each relationship.
              </p>
            </FadeIn>
          </Container>
        </div>
      </section>

      <section className="bg-white py-[clamp(3.5rem,6vw,5.5rem)]">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industryPartners.map((partner, index) => (
              <FadeIn key={partner.slug} delay={index * 0.04}>
                <Link
                  href={`/partners/${partner.slug}`}
                  className="group flex h-full flex-col rounded-[16px] border border-[#E8EEF5] bg-white p-6 shadow-[0_4px_20px_rgba(0,20,52,0.03)] transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#d7e3f0] hover:shadow-[0_14px_36px_rgba(0,20,52,0.08)]"
                >
                  <div className="relative mb-5 flex h-16 items-center justify-center rounded-[12px] bg-[#f8fafc]">
                    <div className="relative h-12 w-[70%]">
                      <Image
                        src={partner.logo}
                        alt={partner.name}
                        fill
                        className="object-contain opacity-80 grayscale transition-[filter,opacity] duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                        sizes="220px"
                      />
                    </div>
                  </div>
                  <p className="kicker text-muted">{partner.sector}</p>
                  <h2 className="mt-2 text-[1.15rem] font-semibold tracking-[-0.02em] text-[#001434]">
                    {partner.name}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5c6b7a]">
                    {partner.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0096FF] transition-transform duration-300 group-hover:translate-x-0.5">
                    View partnership
                    <ArrowRight className="size-3.5" />
                  </span>
                </Link>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
