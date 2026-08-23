const PRODUCTION_ORIGIN = "https://tridentenergyinternational.com";

function stripTrailingSlash(url: string) {
  return url.replace(/\/$/, "");
}

/** Public canonical origin. Never uses a Vercel deployment hostname. */
export function resolveSiteOrigin(raw?: string | null) {
  const value = (raw || "").trim();
  if (!value) return PRODUCTION_ORIGIN;

  try {
    const parsed = new URL(value);
    if (parsed.hostname.endsWith(".vercel.app") || parsed.hostname === "vercel.app") {
      return PRODUCTION_ORIGIN;
    }
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return PRODUCTION_ORIGIN;
    }
    return stripTrailingSlash(parsed.origin);
  } catch {
    return PRODUCTION_ORIGIN;
  }
}

export function isSafeCanonicalUrl(url: string) {
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === "https:" &&
      !parsed.hostname.endsWith(".vercel.app") &&
      parsed.hostname !== "vercel.app"
    );
  } catch {
    return false;
  }
}

export const PRODUCTION_SITE_URL = PRODUCTION_ORIGIN;
