/** Site-wide config - swap values when connecting a CMS / env. */
export const siteConfig = {
  name: "Trident Energy International",
  shortName: "Trident Energy",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://tridentenergy.com",
  description:
    "Trident Energy International is a diversified energy company with over 25 years in the petroleum sector, now leading in solar and hybrid energy solutions that secure supply while accelerating the transition to cleaner power.",
  locale: "en_US",
  alternateLocale: "zh_CN",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contact@tridentenergy.com",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "",
  ogImage: "/images/hero-datacenter.png",
  twitterHandle: "@tridentenergy",
  sameAs: [
    "https://linkedin.com",
    "https://x.com",
    "https://youtube.com",
  ],
} as const;
