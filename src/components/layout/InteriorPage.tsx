import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import {
  InteriorFaq,
  type InteriorFaqItem,
} from "@/components/layout/InteriorFaq";
import {
  BreadcrumbJsonLd,
  CustomSchemaJsonLd,
  WebPageJsonLd,
} from "@/components/seo/JsonLd";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";
import { optimizedLocalSrc } from "@/lib/media";

export interface InteriorCard {
  title: string;
  description: string;
  image: string;
  href?: string;
}

export interface InteriorFeature {
  eyebrow?: string;
  title: string;
  description: string;
  image: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface InteriorDiscover {
  title: string;
  image: string;
  href: string;
  linkLabel?: string;
}

export interface InteriorBodyBlock {
  title: string;
  paragraphs: string[];
}

export interface InteriorLabels {
  learnMore?: string;
  exploreProducts?: string;
  getServiceSupport?: string;
  findSalesChannel?: string;
  discoverMore?: string;
}

export interface InteriorPageProps {
  title: string;
  description: string;
  eyebrow?: string;
  image?: string;
  portfolioTitle?: string;
  portfolioIntro?: string;
  portfolio?: InteriorCard[];
  feature?: InteriorFeature;
  applicationsTitle?: string;
  applicationsIntro?: string;
  applications?: InteriorCard[];
  body?: InteriorBodyBlock[];
  faqsTitle?: string;
  faqsIntro?: string;
  faqs?: InteriorFaqItem[];
  expertTitle?: string;
  expertDescription?: string;
  discoverTitle?: string;
  discover?: InteriorDiscover[];
  ctaLabel?: string;
  ctaHref?: string;
  labels?: InteriorLabels;
  /** Optional CMS JSON-LD — rendered as a script tag only (no visual change). */
  schemaJson?: string;
  /** Route path for hidden BreadcrumbList / WebPage JSON-LD only. */
  path?: string;
}

export type { InteriorFaqItem };

function AccentRule({ className = "" }: { className?: string }) {
  return <span className={`rule ${className}`} />;
}

export function InteriorPage({
  title,
  description,
  eyebrow,
  image = "/images/hero-datacenter.png",
  portfolioTitle,
  portfolioIntro,
  portfolio = [],
  feature,
  applicationsTitle,
  applicationsIntro,
  applications = [],
  body = [],
  faqsTitle,
  faqsIntro,
  faqs = [],
  expertTitle = "Talk to our power experts",
  expertDescription = "Whether you are planning a new facility, modernizing critical systems, or expanding renewables, Trident specialists can help you choose the right architecture.",
  discoverTitle,
  discover = [],
  ctaLabel = "Contact us",
  ctaHref = "/contact",
  labels,
  schemaJson,
  path,
}: InteriorPageProps) {
  const learnMore = labels?.learnMore ?? "Learn more";
  const getServiceSupport = labels?.getServiceSupport ?? "Get service support";
  const findSalesChannel = labels?.findSalesChannel ?? "Find a sales channel";
  const resolvedDiscoverTitle =
    discoverTitle ?? labels?.discoverMore ?? "Discover more";

  return (
    <>
      <CustomSchemaJsonLd json={schemaJson} />
      {path ? (
        <>
          <WebPageJsonLd
            path={path}
            title={title}
            description={description}
            image={image}
          />
          <BreadcrumbJsonLd items={buildBreadcrumbItems(path, title)} />
        </>
      ) : null}
      {/* Hero - ABB-style full-bleed */}
      <section className="relative isolate mt-16 overflow-hidden bg-dark lg:mt-[4.25rem]">
        <div className="relative flex h-[min(70svh,40rem)] min-h-[28rem] items-end sm:h-[min(74svh,44rem)]">
          <Image
            src={optimizedLocalSrc(image)}
            alt={title}
            fill
            priority
            quality={75}
            className="scale-[1.02] object-cover object-center"
            sizes="100vw"
          />
          <div className="hero-overlay absolute inset-0" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_75%,rgba(0,150,255,0.1),transparent_48%)]" />

          <Container className="relative z-10 w-full pb-11 sm:pb-14 lg:pb-16">
            <FadeIn>
              {eyebrow && (
                <div className="eyebrow-row mb-4">
                  <AccentRule />
                  <p className="kicker text-white/85">{eyebrow}</p>
                </div>
              )}
              <h1 className="display max-w-[14ch] text-white">
                {title}
              </h1>
              <p className="mt-6 max-w-[34rem] text-[1.0625rem] leading-[1.6] text-white/90 sm:text-[1.125rem]">
                {description}
              </p>
            </FadeIn>
          </Container>

          <Link
            href={ctaHref}
            className="absolute right-4 bottom-5 z-10 flex size-11 items-center justify-center rounded-full bg-accent text-[#0a1628] shadow-[0_4px_14px_rgba(21,190,64,0.35)] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 hover:shadow-[0_8px_20px_rgba(21,190,64,0.4)] sm:right-8 sm:bottom-8 sm:size-12"
            aria-label={ctaLabel}
          >
            <ArrowRight className="size-4" strokeWidth={2.5} />
          </Link>
        </div>
      </section>

      {/* Portfolio grid */}
      {portfolio.length > 0 && (
        <section id="portfolio" className="bg-white py-[clamp(4rem,7.5vw,6.5rem)]">
          <Container>
            <FadeIn>
              <div className="mb-12 max-w-3xl lg:mb-16">
                {portfolioTitle && (
                  <h2 className="section-title">{portfolioTitle}</h2>
                )}
                {portfolioIntro && (
                  <p className="section-copy max-w-2xl">{portfolioIntro}</p>
                )}
              </div>
            </FadeIn>
            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-14">
              {portfolio.map((item, index) => {
                const inner = (
                  <>
                    <div className="media-frame relative aspect-[4/3] !rounded-b-none !shadow-none">
                      <Image
                        src={optimizedLocalSrc(item.image)}
                        alt=""
                        fill
                        quality={75}
                        className="img-zoom object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                    </div>
                    <div className="px-4 pb-5 pt-5 sm:px-5">
                      <h3 className="text-[1.125rem] font-semibold tracking-[-0.025em] leading-snug text-primary">
                        {item.title}
                      </h3>
                      <p className="mt-3.5 text-[0.9375rem] leading-[1.65] text-muted">
                        {item.description}
                      </p>
                      {item.href && (
                        <span className="mt-4 inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-secondary transition-transform duration-300 group-hover:translate-x-1">
                          {learnMore}
                          <ArrowRight className="size-3.5" />
                        </span>
                      )}
                    </div>
                  </>
                );

                return (
                  <FadeIn key={item.title} delay={0.05 * index}>
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="group card-lift block overflow-hidden rounded-[var(--radius)] bg-white shadow-[0_1px_2px_rgba(0,20,52,0.04)]"
                      >
                        {inner}
                      </Link>
                    ) : (
                      <article className="group overflow-hidden rounded-[var(--radius)] bg-white shadow-[0_1px_2px_rgba(0,20,52,0.04)]">
                        {inner}
                      </article>
                    )}
                  </FadeIn>
                );
              })}
            </div>
          </Container>
        </section>
      )}

      {/* Feature immersive band */}
      {feature && (
        <section className="relative isolate min-h-[30rem] overflow-hidden sm:min-h-[36rem]">
          <Image
            src={optimizedLocalSrc(feature.image)}
            alt=""
            fill
            quality={75}
            className="scale-[1.02] object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.35)_0%,transparent_55%)]" />
          <Container className="relative z-10 flex min-h-[30rem] items-center py-16 sm:min-h-[36rem] sm:py-20">
            <FadeIn>
              <div className="max-w-xl rounded-[var(--radius-md)] bg-[rgba(0,20,52,0.9)] px-8 py-9 text-white shadow-[0_16px_48px_rgba(0,0,0,0.28)] backdrop-blur-[6px] sm:px-11 sm:py-11">
                {feature.eyebrow && (
                  <p className="kicker text-white/65">{feature.eyebrow}</p>
                )}
                <h2 className="mt-3.5 text-[clamp(1.55rem,2.9vw,2.25rem)] font-semibold tracking-[-0.032em] leading-[1.14] uppercase">
                  {feature.title}
                </h2>
                <p className="mt-5 text-[1.025rem] leading-[1.65] text-white/88">
                  {feature.description}
                </p>
                <div className="mt-8">
                  <Button href={feature.ctaHref} variant="accent" arrow>
                    {feature.ctaLabel}
                  </Button>
                </div>
              </div>
            </FadeIn>
          </Container>
        </section>
      )}

      {/* Applications / use-cases */}
      {applications.length > 0 && (
        <section className="bg-white py-[clamp(4rem,7.5vw,6.5rem)]">
          <Container>
            <FadeIn>
              <div className="mb-12 max-w-3xl lg:mb-16">
                {applicationsTitle && (
                  <h2 className="section-title">{applicationsTitle}</h2>
                )}
                {applicationsIntro && (
                  <p className="section-copy max-w-2xl">
                    {applicationsIntro}
                  </p>
                )}
              </div>
            </FadeIn>
            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 md:grid-cols-3 md:gap-x-9 md:gap-y-14">
              {applications.map((item, index) => {
                const inner = (
                  <>
                    <div className="media-frame relative aspect-[5/4] !rounded-b-none !shadow-none">
                      <Image
                        src={optimizedLocalSrc(item.image)}
                        alt=""
                        fill
                        quality={75}
                        className="img-zoom object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="px-4 pb-5 pt-5 sm:px-5">
                      <h3 className="text-[1.2rem] font-semibold tracking-[-0.025em] leading-snug text-primary">
                        {item.title}
                      </h3>
                      <p className="mt-3.5 text-[0.975rem] leading-[1.7] text-muted">
                        {item.description}
                      </p>
                    </div>
                  </>
                );

                return (
                  <FadeIn key={item.title} delay={0.06 * index}>
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="group card-lift block overflow-hidden rounded-[var(--radius)] bg-white shadow-[0_1px_2px_rgba(0,20,52,0.04)]"
                      >
                        {inner}
                      </Link>
                    ) : (
                      <article className="group overflow-hidden rounded-[var(--radius)] bg-white shadow-[0_1px_2px_rgba(0,20,52,0.04)]">
                        {inner}
                      </article>
                    )}
                  </FadeIn>
                );
              })}
            </div>
          </Container>
        </section>
      )}

      {/* Long-form body for legal / company depth */}
      {body.length > 0 && (
        <section className="border-t border-border bg-light py-[clamp(4rem,7.5vw,6rem)]">
          <Container className="max-w-4xl">
            <div className="space-y-14">
              {body.map((block, index) => (
                <FadeIn key={block.title} delay={0.04 * index}>
                  <article>
                    <h2 className="text-[clamp(1.3rem,2.1vw,1.65rem)] font-semibold tracking-[-0.025em] text-primary uppercase">
                      {block.title}
                    </h2>
                    <div className="mt-5 space-y-5">
                      {block.paragraphs.map((p) => (
                        <p
                          key={p.slice(0, 48)}
                          className="text-[1.0625rem] leading-[1.75] text-muted"
                        >
                          {p}
                        </p>
                      ))}
                    </div>
                  </article>
                </FadeIn>
              ))}
            </div>
          </Container>
        </section>
      )}

      {faqs.length > 0 ? (
        <InteriorFaq
          title={faqsTitle}
          intro={faqsIntro}
          items={faqs}
        />
      ) : null}

      {/* Expert CTA - dark band with 3 buttons */}
      <section className="cta-depth bg-dark py-[clamp(3.75rem,6.5vw,5.5rem)] text-white">
        <Container>
          <FadeIn>
            <h2 className="max-w-3xl text-[clamp(1.75rem,3.3vw,2.6rem)] font-semibold tracking-[-0.035em] leading-[1.08] uppercase">
              {expertTitle}
            </h2>
            <p className="mt-5 max-w-2xl text-[1.0625rem] leading-[1.65] text-white/78">
              {expertDescription}
            </p>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <Button href={ctaHref} variant="accent" arrow>
                {ctaLabel}
              </Button>
              <Button href="/contact/phone" variant="outline">
                {getServiceSupport}
              </Button>
              <Button href="/contact/partners" variant="outline">
                {findSalesChannel}
              </Button>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* Discover more */}
      {discover.length > 0 && (
        <section className="bg-white py-[clamp(4rem,7.5vw,6.5rem)]">
          <Container>
            <FadeIn>
              <h2 className="section-title mb-12 lg:mb-16">
                {resolvedDiscoverTitle}
              </h2>
            </FadeIn>
            <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-9">
              {discover.map((item, index) => (
                <FadeIn key={item.href + item.title} delay={0.06 * index}>
                  <article className="group card-lift flex h-full flex-col overflow-hidden rounded-[var(--radius)] bg-white shadow-[0_1px_2px_rgba(0,20,52,0.04)]">
                    <div className="media-frame relative aspect-[16/10] !rounded-none !shadow-none">
                      <Image
                        src={optimizedLocalSrc(item.image)}
                        alt=""
                        fill
                        quality={75}
                        className="img-zoom object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    </div>
                    <div className="flex flex-1 flex-col px-5 pb-6 pt-5 sm:px-6 sm:pb-7 sm:pt-6">
                      <h3 className="text-[1.25rem] font-semibold tracking-[-0.025em] leading-snug text-primary">
                        {item.title}
                      </h3>
                      <div className="mt-auto pt-6">
                        <Link
                          href={item.href}
                          aria-label={`${item.linkLabel ?? learnMore} about ${item.title}`}
                          className="inline-flex items-center gap-2 rounded-full border border-primary/20 px-5 py-2.5 text-[0.875rem] font-semibold text-primary shadow-[0_1px_2px_rgba(0,20,52,0.04)] transition-[border-color,color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-x-1 hover:border-secondary hover:text-secondary hover:shadow-[0_4px_12px_rgba(0,150,255,0.12)]"
                        >
                          {item.linkLabel ?? learnMore}
                          <span className="sr-only"> about {item.title}</span>
                          <ArrowRight className="size-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </FadeIn>
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
