import { absoluteUrl } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { isPlaceholderSocialUrl } from "@/lib/media";

type BreadcrumbItem = { name: string; path: string };

function realSocialUrls(urls?: string[]) {
  return (urls || []).filter((url) => url && !isPlaceholderSocialUrl(url));
}

function JsonLdScript({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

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
  const profiles = realSocialUrls(sameAs);
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: name || siteConfig.name,
    url: siteConfig.url,
    logo: absoluteUrl(logo || "/brand/logo.png"),
    description: description || siteConfig.description,
  };

  if (email) data.email = email;
  if (phone) data.telephone = phone;
  if (address) {
    data.address = {
      "@type": "PostalAddress",
      streetAddress: address,
    };
  }
  if (profiles.length) data.sameAs = profiles;
  if (email || phone) {
    data.contactPoint = [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        ...(email ? { email } : {}),
        ...(phone ? { telephone: phone } : {}),
        availableLanguage: ["English", "Chinese"],
      },
    ];
  }

  return <JsonLdScript data={data} />;
}

export function WebSiteJsonLd({ name }: { name?: string }) {
  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: name || siteConfig.name,
        url: siteConfig.url,
        inLanguage: "en",
        publisher: {
          "@type": "Organization",
          name: name || siteConfig.name,
          url: siteConfig.url,
        },
      }}
    />
  );
}

export function WebPageJsonLd({
  path,
  title,
  description,
  image,
}: {
  path: string;
  title: string;
  description?: string;
  image?: string;
}) {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    url: absoluteUrl(path),
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    inLanguage: "en",
  };
  if (description) data.description = description;
  if (image) data.primaryImageOfPage = absoluteUrl(image);

  return <JsonLdScript data={data} />;
}

export function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  if (items.length < 2) return null;

  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: absoluteUrl(item.path),
        })),
      }}
    />
  );
}

/** Renders CMS-authored JSON-LD without affecting visual layout. FAQPage is ignored. */
export function CustomSchemaJsonLd({ json }: { json?: string }) {
  if (!json?.trim()) return null;
  try {
    const parsed = JSON.parse(json) as { "@type"?: string } | unknown[];
    const types = Array.isArray(parsed)
      ? parsed.map((item) =>
          item && typeof item === "object" && "@type" in item
            ? String((item as { "@type"?: string })["@type"])
            : ""
        )
      : [typeof parsed === "object" && parsed && "@type" in parsed ? String(parsed["@type"]) : ""];
    if (types.some((type) => type === "FAQPage")) return null;
    return <JsonLdScript data={parsed} />;
  } catch {
    return null;
  }
}
