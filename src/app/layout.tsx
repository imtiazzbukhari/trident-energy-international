import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Inter, Noto_Sans_SC, Space_Grotesk } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageLoader } from "@/components/layout/PageLoader";
import { SkipToContent } from "@/components/layout/SkipToContent";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { OrganizationJsonLd, WebSiteJsonLd } from "@/components/seo/JsonLd";
import { TrackingBody, TrackingHead } from "@/components/cms/TrackingScripts";
import { WhatsAppWidget } from "@/components/cms/WhatsAppWidget";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { getLocale } from "@/i18n/get-locale";
import { getPublicShell } from "@/cms/public";
import { footerSocialUrls } from "@/cms/enterprise";
import { siteConfig } from "@/lib/site";
import { absoluteUrl } from "@/lib/seo";
import { isPlaceholderSocialUrl } from "@/lib/media";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

const notoSansSc = Noto_Sans_SC({
  variable: "--font-noto-sc",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  preload: false,
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Trident Energy International | Critical Power Infrastructure",
    template: "%s | Trident Energy International",
  },
  description: siteConfig.description,
  keywords: [
    "UPS Systems",
    "Battery Energy Storage",
    "Telecom Power",
    "Solar Energy",
    "Critical Power",
    "Data Centres",
    "Electrical Engineering",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  applicationName: siteConfig.name,
  openGraph: {
    title: siteConfig.name,
    description:
      "Critical power infrastructure engineered for industries that cannot pause.",
    type: "website",
    locale: siteConfig.locale,
    alternateLocale: [siteConfig.alternateLocale],
    siteName: siteConfig.name,
    url: absoluteUrl("/"),
    images: [
      {
        url: absoluteUrl(siteConfig.ogImage),
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description:
      "Critical power infrastructure engineered for industries that cannot pause.",
    images: [absoluteUrl(siteConfig.ogImage)],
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
  icons: {
    icon: "/icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const headerList = await headers();
  const isAdmin = headerList.get("x-trident-admin") === "1";
  const isPrint = headerList.get("x-trident-print") === "1";
  const bareShell = isAdmin || isPrint;

  const shell = bareShell ? null : await getPublicShell();
  const footer = shell?.footer ?? null;
  const social = shell?.social ?? null;
  const seo = shell?.seo ?? null;
  const integrations = shell?.integrations ?? null;
  const whatsapp = shell?.whatsapp ?? null;
  const company = shell?.company ?? null;
  const contact = shell?.contact ?? null;

  const logoSrc =
    company?.companyLogo || company?.darkLogo || "/brand/logo.png";
  const brandName = company?.companyName || seo?.siteTitle || siteConfig.name;
  const sameAs =
    social?.platforms
      ?.filter((p) => p.enabled && p.url && !isPlaceholderSocialUrl(p.url))
      .map((p) => p.url) || [];

  const fontClass =
    locale === "zh"
      ? `${spaceGrotesk.variable} ${inter.variable} ${notoSansSc.variable}`
      : `${spaceGrotesk.variable} ${inter.variable}`;

  return (
    <html
      lang={locale === "zh" ? "zh-CN" : "en"}
      className={fontClass}
      data-locale={locale}
    >
      <head>
        {!bareShell && integrations ? (
          <TrackingHead integrations={integrations} />
        ) : null}
        {!bareShell && company?.favicon ? (
          <link rel="icon" href={company.favicon} />
        ) : null}
      </head>
      <body
        className={`antialiased ${locale === "zh" ? "font-zh" : ""}`}
        suppressHydrationWarning
      >
        {!bareShell && integrations ? (
          <TrackingBody integrations={integrations} />
        ) : null}
        <LocaleProvider initialLocale={locale}>
          {bareShell ? (
            children
          ) : (
            <>
              <SkipToContent />
              <PageLoader />
              <Header logoSrc={logoSrc} brandName={brandName} />
              <SmoothScrollProvider>
                <main id="main-content">{children}</main>
              </SmoothScrollProvider>
              <Footer
                cmsFooter={footer!}
                social={footerSocialUrls(social)}
                seoTitle={seo!.siteTitle}
              />
              {whatsapp ? <WhatsAppWidget config={whatsapp} /> : null}
              <OrganizationJsonLd
                name={brandName}
                description={company?.description || seo?.defaultDescription}
                email={contact?.email || company?.email}
                phone={contact?.phone || company?.phone}
                logo={logoSrc}
                sameAs={sameAs}
                address={
                  contact?.headOfficeAddress ||
                  contact?.address ||
                  company?.headOfficeAddress
                }
              />
              <WebSiteJsonLd name={brandName} />
            </>
          )}
        </LocaleProvider>
      </body>
    </html>
  );
}
