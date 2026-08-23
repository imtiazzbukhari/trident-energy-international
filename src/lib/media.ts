const LOCAL_WEBP: Record<string, string> = {
  "/images/hero-datacenter.png": "/images/hero-datacenter.webp",
  "/images/hero-datacenter-poster.jpg": "/images/hero-datacenter.webp",
  "/images/company-building.png": "/images/company-building.webp",
  "/images/industry-bess.png": "/images/industry-bess.webp",
  "/images/industry-datacenter.png": "/images/industry-datacenter.webp",
  "/images/industry-solar.png": "/images/industry-solar.webp",
  "/images/industry-telecom.png": "/images/industry-telecom.webp",
  "/images/industry-ups.png": "/images/industry-ups.webp",
  "/images/contact-handshake.png": "/images/contact-handshake.webp",
  "/images/contact-phone.png": "/images/contact-phone.webp",
  "/images/contact-support.png": "/images/contact-support.webp",
};

/** Prefer the existing WebP sibling for known local assets. CMS/remote URLs are unchanged. */
export function optimizedLocalSrc(src?: string | null) {
  if (!src) return src || "";
  return LOCAL_WEBP[src] || src;
}

export function isPlaceholderSocialUrl(url: string) {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");
    const generic = new Set([
      "linkedin.com",
      "x.com",
      "twitter.com",
      "youtube.com",
      "facebook.com",
      "instagram.com",
    ]);
    return generic.has(host) && (parsed.pathname === "/" || parsed.pathname === "");
  } catch {
    return true;
  }
}
