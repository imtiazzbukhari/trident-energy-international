import { absoluteUrl } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

type BreadcrumbItem = { name: string; path: string };

export function OrganizationJsonLd({
  name,
  description,
  email,
  phone,
  logo,
  sameAs,
  address,
}: {
  name?: string;
  description?: string;
  email?: string;
  phone?: string;
  logo?: string;
  sameAs?: string[];
  address?: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: name || siteConfig.name,
    url: siteConfig.url,
    logo: absoluteUrl(logo || "/brand/logo.png"),
    description: description || siteConfig.description,
    email: email || siteConfig.email,
    telephone: phone || siteConfig.phone || undefined,
    address: address
      ? {
          "@type": "PostalAddress",
          streetAddress: address,
        }
      : undefined,
    sameAs: (sameAs && sameAs.length ? sameAs : siteConfig.sameAs).filter(Boolean),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: email || siteConfig.email,
        telephone: phone || undefined,
        availableLanguage: ["English", "Chinese"],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function WebSiteJsonLd({ name }: { name?: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: name || siteConfig.name,
    url: siteConfig.url,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteConfig.url}/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  if (!items.length) return null;

  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function FaqJsonLd({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  if (!items.length) return null;
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** Renders CMS-authored JSON-LD without affecting visual layout. */
export function CustomSchemaJsonLd({ json }: { json?: string }) {
  if (!json?.trim()) return null;
  try {
    const parsed = JSON.parse(json) as unknown;
    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(parsed) }}
      />
    );
  } catch {
    return null;
  }
}
