import type { Metadata } from "next";
import { isSafeCanonicalUrl } from "@/lib/site-url";
import { siteConfig } from "@/lib/site";

type PageMetaInput = {
  metaTitle: string;
  metaDescription: string;
  image?: string;
  title?: string;
  keywords?: string;
  canonicalUrl?: string;
  robotsIndex?: boolean;
};

function titled(value: string) {
  return /trident energy/i.test(value) ? { absolute: value } : value;
}

export function absoluteUrl(path = "/") {
  const base = siteConfig.url.replace(/\/$/, "");
  if (!path || path === "/") return base;
  if (/^https?:\/\//i.test(path)) {
    return isSafeCanonicalUrl(path) ? path.replace(/\/$/, "") : base;
  }
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildPageMetadata(
  page: PageMetaInput,
  path: string
): Metadata {
  const title = page.metaTitle;
  const description = page.metaDescription;
  const cmsCanonical = page.canonicalUrl?.trim();
  const url =
    cmsCanonical && isSafeCanonicalUrl(cmsCanonical)
      ? cmsCanonical.replace(/\/$/, "")
      : absoluteUrl(path);
  const image = absoluteUrl(page.image ?? siteConfig.ogImage);
  const ogTitle = /trident energy/i.test(title)
    ? title
    : `${title} | ${siteConfig.name}`;
  const indexable = page.robotsIndex !== false;

  return {
    title: titled(title),
    description,
    keywords: page.keywords
      ? page.keywords
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      : undefined,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: ogTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: page.title ?? title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [image],
    },
    robots: {
      index: indexable,
      follow: indexable,
      googleBot: {
        index: indexable,
        follow: indexable,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export function homeMetadata(): Metadata {
  return {
    ...buildPageMetadata(
      {
        metaTitle: `${siteConfig.name} | Critical Power Infrastructure`,
        metaDescription: siteConfig.description,
        image: siteConfig.ogImage,
        title: siteConfig.name,
      },
      "/"
    ),
    title: {
      absolute: `${siteConfig.name} | Critical Power Infrastructure`,
    },
  };
}
