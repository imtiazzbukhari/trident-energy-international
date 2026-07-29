import { WEBSITE_PDF_HOSTED_URL } from "@/lib/website-pdf-hosted-url";

export const WEBSITE_PDF_NAME = "Trident-Energy-International-Website.pdf";
export const WEBSITE_PDF_PATH = `/downloads/${WEBSITE_PDF_NAME}`;

/** Stable Blob object pathname (Vercel Blob). */
export const WEBSITE_PDF_BLOB_PATHNAME = `downloads/${WEBSITE_PDF_NAME}`;

export const WEBSITE_PDF_MISSING_MESSAGE =
  "Website PDF has not been generated yet.";

/**
 * Prefer env (Vercel dashboard) then the committed hosted URL from upload script.
 */
export function getWebsitePdfPublicUrl(): string {
  const fromEnv = (process.env.NEXT_PUBLIC_WEBSITE_PDF_URL || "").trim();
  if (fromEnv) return fromEnv;
  return (WEBSITE_PDF_HOSTED_URL || "").trim();
}
