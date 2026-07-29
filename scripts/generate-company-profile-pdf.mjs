/**
 * Generate Trident Energy International Company Profile PDF.
 *
 * Usage:
 *   npm run pdf
 *   PDF_BASE_URL=http://127.0.0.1:3000 npm run pdf
 *   PDF_BASE_URL=https://trident-energy-international.vercel.app npm run pdf
 */

import { createServer } from "node:http";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "node:url";
import { createRequire } from "node:module";
import next from "next";
import { chromium } from "playwright";
import { PDFDocument } from "pdf-lib";

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "public", "downloads");
const outFile = path.join(
  outDir,
  "Trident-Energy-International-Company-Profile.pdf"
);
const PRINT_PATH = "/print/company-profile";

const FOOTER_TEMPLATE = `
<div style="width:100%;font-size:8px;font-family:Inter,Helvetica,Arial,sans-serif;color:#595959;padding:0 12mm;display:flex;justify-content:space-between;align-items:center;">
  <span>Trident Energy International · Company Profile</span>
  <span><span class="pageNumber"></span> / <span class="totalPages"></span></span>
</div>`;

async function urlIsReachable(url) {
  try {
    const res = await fetch(url, { method: "GET", redirect: "follow" });
    return res.ok;
  } catch {
    return false;
  }
}

async function startLocalNext(port) {
  const hasBuild = (() => {
    try {
      require("fs").accessSync(path.join(root, ".next", "BUILD_ID"));
      return true;
    } catch {
      return false;
    }
  })();
  const dev = process.env.PDF_DEV === "1" || !hasBuild;
  const app = next({
    dev,
    dir: root,
    hostname: "127.0.0.1",
    port,
  });
  await app.prepare();
  const handle = app.getRequestHandler();
  const server = createServer((req, res) => {
    const parsed = parse(req.url, true);
    handle(req, res, parsed);
  });
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, "127.0.0.1", resolve);
  });
  return {
    baseUrl: `http://127.0.0.1:${port}`,
    async close() {
      await new Promise((resolve) => server.close(resolve));
    },
  };
}

async function renderPdf(baseUrl) {
  const target = `${baseUrl.replace(/\/$/, "")}${PRINT_PATH}`;
  console.log(`Rendering PDF from ${target}`);

  const browser = await chromium.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
  });

  try {
    const page = await browser.newPage({
      viewport: { width: 1240, height: 1754 },
      deviceScaleFactor: 2,
    });

    console.log("Navigating…");
    await page.goto(target, {
      waitUntil: "domcontentloaded",
      timeout: 180_000,
    });

    console.log("Waiting for document root…");
    await page.waitForSelector("[data-company-profile]", { timeout: 60_000 });

    console.log("Waiting for images…");
    await page.evaluate(async () => {
      const imgs = [...document.images];
      await Promise.all(
        imgs.map(
          (img) =>
            img.complete ||
            new Promise((resolve) => {
              const done = () => resolve(undefined);
              img.addEventListener("load", done, { once: true });
              img.addEventListener("error", done, { once: true });
              setTimeout(done, 5000);
            })
        )
      );
    });
    await new Promise((r) => setTimeout(r, 500));

    console.log("Printing PDF…");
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
      timeout: 120_000,
    });
    console.log(`PDF buffer size: ${pdf.length}`);
    return pdf;
  } finally {
    await browser.close();
  }
}

async function withMetadata(pdfBytes) {
  const doc = await PDFDocument.load(pdfBytes);
  doc.setTitle("Trident Energy International Company Profile");
  doc.setAuthor("Trident Energy International");
  doc.setSubject("Critical Power Infrastructure Solutions");
  doc.setKeywords([
    "UPS",
    "BESS",
    "Renewable Energy",
    "Telecom Power",
    "Critical Power",
  ]);
  doc.setProducer("Trident Energy International");
  doc.setCreator("Trident Energy Company Profile Generator");
  return Buffer.from(await doc.save({ useObjectStreams: true }));
}

async function main() {
  let closer = null;
  let baseUrl = process.env.PDF_BASE_URL?.replace(/\/$/, "");

  try {
    if (baseUrl) {
      const ok = await urlIsReachable(`${baseUrl}${PRINT_PATH}`);
      if (!ok) {
        throw new Error(
          `PDF_BASE_URL is set but ${baseUrl}${PRINT_PATH} is not reachable`
        );
      }
    } else {
      const local = "http://127.0.0.1:3000";
      if (await urlIsReachable(`${local}${PRINT_PATH}`)) {
        baseUrl = local;
        console.log("Using existing Next.js server on :3000");
      } else {
        const port = Number(process.env.PDF_PORT || 3457);
        console.log(`Starting local Next.js server on :${port}…`);
        closer = await startLocalNext(port);
        baseUrl = closer.baseUrl;
      }
    }

    const raw = await renderPdf(baseUrl);
    const pdf = await withMetadata(raw);
    await mkdir(outDir, { recursive: true });
    await writeFile(outFile, pdf);
    console.log(`Wrote ${outFile} (${pdf.length} bytes)`);
  } finally {
    if (closer) {
      try {
        await Promise.race([
          closer.close(),
          new Promise((resolve) => setTimeout(resolve, 3000)),
        ]);
      } catch {
        /* ignore shutdown errors */
      }
    }
  }
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
