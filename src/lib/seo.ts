import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

type PageMetaInput = {
  metaTitle: string;
  metaDescription: string;
  image?: string;
  title?: string;
};

export function absoluteUrl(path = "/") {
  const base = siteConfig.url.replace(/\/$/, "");
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildPageMetadata(
  page: PageMetaInput,
  path: string
): Metadata {
  const title = page.metaTitle;
  const description = page.metaDescription;
  const url = absoluteUrl(path);
  const image = absoluteUrl(page.image ?? siteConfig.ogImage);

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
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
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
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
        metaTitle: siteConfig.name,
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
