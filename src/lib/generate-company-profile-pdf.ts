import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

export const COMPANY_PROFILE_PDF_FILENAME =
  "Trident-Energy-International-Company-Profile.pdf";

export function companyProfilePdfAbsolutePath(cwd = process.cwd()) {
  return path.join(cwd, "public", "downloads", COMPANY_PROFILE_PDF_FILENAME);
}

const FOOTER_TEMPLATE = `
<div style="width:100%;font-size:8px;font-family:Inter,Helvetica,Arial,sans-serif;color:#595959;padding:0 12mm;display:flex;justify-content:space-between;align-items:center;">
  <span>Trident Energy International · Company Profile</span>
  <span><span class="pageNumber"></span> / <span class="totalPages"></span></span>
</div>`;

export type PdfMeta = {
  title: string;
  author: string;
  subject: string;
  keywords: string;
};

export const COMPANY_PROFILE_PDF_META: PdfMeta = {
  title: "Trident Energy International Company Profile",
  author: "Trident Energy International",
  subject: "Critical Power Infrastructure Solutions",
  keywords:
    "UPS, BESS, Renewable Energy, Telecom Power, Critical Power",
};

/**
 * Renders the print route to a PDF buffer using Playwright Chromium.
 */
export async function renderCompanyProfilePdf(
  baseUrl: string
): Promise<Buffer> {
  const { chromium } = await import("playwright");
  const target = `${baseUrl.replace(/\/$/, "")}/print/company-profile`;

  const browser = await chromium.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 1240, height: 1754 },
      deviceScaleFactor: 2,
    });

    await page.goto(target, {
      waitUntil: "domcontentloaded",
      timeout: 180_000,
    });

    await page.waitForSelector("[data-company-profile]", { timeout: 60_000 });

    await page.evaluate(async () => {
      await Promise.all(
        [...document.images].map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise<void>((resolve) => {
                const done = () => resolve();
                img.addEventListener("load", done, { once: true });
                img.addEventListener("error", done, { once: true });
                setTimeout(done, 5000);
              })
        )
      );
    });
    await new Promise((r) => setTimeout(r, 500));

    const pdf = await page.pdf({
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: true,
      headerTemplate: "<div></div>",
      footerTemplate: FOOTER_TEMPLATE,
      margin: {
        top: "12mm",
        right: "12mm",
        bottom: "16mm",
        left: "12mm",
      },
    });

    return Buffer.from(pdf);
  } finally {
    await browser.close();
  }
}

export async function writeCompanyProfilePdf(
  buffer: Buffer,
  cwd = process.cwd()
) {
  const filePath = companyProfilePdfAbsolutePath(cwd);
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, buffer);
  return filePath;
}

/**
 * Apply PDF document metadata via pdf-lib when available.
 */
export async function applyPdfMetadata(
  buffer: Buffer,
  meta: PdfMeta = COMPANY_PROFILE_PDF_META
): Promise<Buffer> {
  try {
    const { PDFDocument } = await import("pdf-lib");
    const doc = await PDFDocument.load(buffer);
    doc.setTitle(meta.title);
    doc.setAuthor(meta.author);
    doc.setSubject(meta.subject);
    doc.setKeywords(meta.keywords.split(",").map((k) => k.trim()));
    doc.setProducer("Trident Energy International");
    doc.setCreator("Trident Energy Company Profile Generator");
    const out = await doc.save({ useObjectStreams: true });
    return Buffer.from(out);
  } catch {
    return buffer;
  }
}
