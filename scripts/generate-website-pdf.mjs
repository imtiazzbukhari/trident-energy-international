/**
 * Exact visual clone of the live website as a single PDF (Chrome desktop 1920px).
 *
 * Usage:
 *   npm run website-pdf
 *   WEBSITE_PDF_BASE_URL=https://trident-energy-international.vercel.app npm run website-pdf
 *   WEBSITE_PDF_BASE_URL=http://127.0.0.1:3000 npm run website-pdf
 */

import { mkdir, writeFile, rename, unlink } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import { PDFDocument } from "pdf-lib";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "public", "downloads");
const outFile = path.join(outDir, "Trident-Energy-International-Website.pdf");

const DEFAULT_BASE = "https://trident-energy-international.vercel.app";
const VIEWPORT = { width: 1920, height: 1080 };
/** Paper height per PDF sheet at 1920 CSS px width (desktop viewport). */
const PDF_PAGE_HEIGHT_PX = 1080;

const EXCLUDE_PREFIXES = [
  "/admin",
  "/api",
  "/print",
  "/offline",
  "/_next",
  "/downloads",
];

const EXCLUDE_EXACT = new Set(["/icon.png", "/robots.txt", "/sitemap.xml"]);

const MINIMAL_PRINT_CSS = `
  html, body {
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
`;

function normalizeBase(url) {
  return url.replace(/\/$/, "");
}

function isExcludedPath(pathname) {
  if (EXCLUDE_EXACT.has(pathname)) return true;
  return EXCLUDE_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`)
  );
}

function pathSortKey(pathname) {
  if (pathname === "/") return "0";
  const depth = pathname.split("/").filter(Boolean).length;
  return `${depth}-${pathname}`;
}

async function discoverFromSitemap(baseUrl) {
  const urls = new Set();
  try {
    const res = await fetch(`${baseUrl}/sitemap.xml`, {
      headers: { Accept: "application/xml,text/xml,*/*" },
    });
    if (!res.ok) return urls;
    const xml = await res.text();
    for (const match of xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/gi)) {
      try {
        const u = new URL(match[1].trim());
        if (u.origin === new URL(baseUrl).origin && !isExcludedPath(u.pathname)) {
          urls.add(u.pathname.replace(/\/$/, "") || "/");
        }
      } catch {
        /* ignore bad loc */
      }
    }
  } catch (err) {
    console.warn("Sitemap discovery failed:", err.message);
  }
  return urls;
}

async function discoverNavLinks(page, baseUrl) {
  const origin = new URL(baseUrl).origin;
  const found = new Set();
  try {
    await page.goto(`${baseUrl}/`, {
      waitUntil: "domcontentloaded",
      timeout: 90_000,
    });
    const hrefs = await page.evaluate((originUrl) => {
      const out = [];
      const roots = [
        ...document.querySelectorAll("header a[href], footer a[href], nav a[href]"),
      ];
      for (const a of roots) {
        try {
          const u = new URL(a.getAttribute("href") || "", originUrl);
          if (u.origin !== originUrl) continue;
          out.push(u.pathname);
        } catch {
          /* ignore */
        }
      }
      return out;
    }, origin);

    for (const raw of hrefs) {
      let pathname = raw.split("#")[0].split("?")[0];
      if (!pathname) continue;
      if (pathname.length > 1 && pathname.endsWith("/")) {
        pathname = pathname.slice(0, -1);
      }
      if (!isExcludedPath(pathname)) found.add(pathname);
    }
  } catch (err) {
    console.warn("Nav discovery failed:", err.message);
  }
  return found;
}

async function discoverByCrawl(page, baseUrl, seeds) {
  const origin = new URL(baseUrl).origin;
  const found = new Set(seeds);
  const queue = [...seeds];

  while (queue.length) {
    const pathname = queue.shift();
    const target = `${baseUrl}${pathname === "/" ? "/" : pathname}`;
    try {
      await page.goto(target, { waitUntil: "domcontentloaded", timeout: 90_000 });
      const hrefs = await page.evaluate((originUrl) => {
        const out = [];
        for (const a of document.querySelectorAll("a[href]")) {
          try {
            const u = new URL(a.getAttribute("href"), originUrl);
            if (u.origin !== originUrl) continue;
            out.push(u.pathname);
          } catch {
            /* ignore */
          }
        }
        return out;
      }, origin);

      for (const raw of hrefs) {
        let pathname = raw.split("#")[0].split("?")[0];
        if (!pathname) continue;
        if (pathname.length > 1 && pathname.endsWith("/")) {
          pathname = pathname.slice(0, -1);
        }
        if (isExcludedPath(pathname)) continue;
        if (found.has(pathname)) continue;
        found.add(pathname);
        queue.push(pathname);
      }
    } catch (err) {
      console.warn(`Crawl failed for ${pathname}:`, err.message);
    }
  }

  return found;
}

async function waitForPageReady(page) {
  await page.waitForSelector("body", { timeout: 60_000 });

  // Fonts
  await page.evaluate(async () => {
    if (document.fonts?.ready) {
      await Promise.race([
        document.fonts.ready,
        new Promise((r) => setTimeout(r, 8000)),
      ]);
    }
  });

  // Scroll through page to trigger lazy-load + scroll reveals
  await page.evaluate(async () => {
    const delay = (ms) => new Promise((r) => setTimeout(r, ms));
    const height = Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight
    );
    const step = Math.max(400, Math.floor(window.innerHeight * 0.75));
    for (let y = 0; y < height; y += step) {
      window.scrollTo(0, y);
      await delay(80);
    }
    window.scrollTo(0, height);
    await delay(200);
    window.scrollTo(0, 0);
    await delay(200);
  });

  // Force reveal elements to final state (in case GSAP mid-flight)
  await page.evaluate(() => {
    document
      .querySelectorAll("[data-reveal], [data-reveal-card], [data-footer-reveal]")
      .forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
  });

  // Videos → show a rendered frame / poster
  await page.evaluate(async () => {
    const videos = [...document.querySelectorAll("video")];
    await Promise.all(
      videos.map(
        (video) =>
          new Promise((resolve) => {
            const done = () => resolve(undefined);
            try {
              video.muted = true;
              video.controls = false;
              video.pause();
              const onSeeked = () => {
                video.pause();
                done();
              };
              video.addEventListener("seeked", onSeeked, { once: true });
              if (video.readyState >= 2) {
                video.currentTime = Math.min(0.25, (video.duration || 1) * 0.05);
              } else {
                video.addEventListener(
                  "loadeddata",
                  () => {
                    try {
                      video.currentTime = Math.min(
                        0.25,
                        (video.duration || 1) * 0.05
                      );
                    } catch {
                      done();
                    }
                  },
                  { once: true }
                );
                video.load();
              }
              setTimeout(done, 4000);
            } catch {
              done();
            }
          })
      )
    );
  });

  // Images (incl. lazy)
  await page.evaluate(async () => {
    const imgs = [...document.images];
    await Promise.all(
      imgs.map(
        (img) =>
          img.complete && img.naturalWidth > 0
            ? Promise.resolve()
            : new Promise((resolve) => {
                const done = () => resolve(undefined);
                img.addEventListener("load", done, { once: true });
                img.addEventListener("error", done, { once: true });
                setTimeout(done, 6000);
              })
      )
    );
  });

  // Hide transient UI that is not part of page content chrome for print
  await page.evaluate(() => {
    document
      .querySelectorAll('[aria-hidden="true"][class*="pointer-events-none"]')
      .forEach((el) => {
        if (el.textContent?.includes?.("") && el.querySelector("img[src*='logo']")) {
          el.style.display = "none";
        }
      });
  });

  // Settle counters / motion
  await new Promise((r) => setTimeout(r, 600));
}

async function renderRoutePdf(page, baseUrl, pathname) {
  const url = `${baseUrl}${pathname === "/" ? "/" : pathname}`;
  console.log(`  Rendering ${pathname}`);

  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 120_000 });
  await waitForPageReady(page);

  await page.addStyleTag({ content: MINIMAL_PRINT_CSS });

  const scrollHeight = await page.evaluate((minH) =>
    Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight,
      minH
    )
  , VIEWPORT.height);

  // Exact desktop width; fixed sheet height so long pages continue across sheets.
  const pdf = await page.pdf({
    width: `${VIEWPORT.width}px`,
    height: `${PDF_PAGE_HEIGHT_PX}px`,
    printBackground: true,
    displayHeaderFooter: false,
    margin: { top: "0", right: "0", bottom: "0", left: "0" },
    scale: 1,
    preferCSSPageSize: false,
  });

  console.log(`    scrollHeight=${scrollHeight}px → PDF sheet ${VIEWPORT.width}x${PDF_PAGE_HEIGHT_PX}`);
  return pdf;
}

async function mergePdfs(buffers) {
  const merged = await PDFDocument.create();
  for (const buf of buffers) {
    const doc = await PDFDocument.load(buf);
    const pages = await merged.copyPages(doc, doc.getPageIndices());
    for (const p of pages) merged.addPage(p);
  }
  merged.setTitle("Trident Energy International — Website");
  merged.setAuthor("Trident Energy International");
  merged.setSubject("Exact visual clone of the live website");
  merged.setKeywords([
    "Trident Energy",
    "Website PDF",
    "UPS",
    "BESS",
    "Critical Power",
  ]);
  merged.setCreator("Trident Energy Website PDF Generator");
  merged.setProducer("Playwright Chromium");
  return Buffer.from(await merged.save({ useObjectStreams: true }));
}

function runGhostscriptCompress(inputPath, outputPath) {
  return new Promise((resolve, reject) => {
    const child = spawn(
      "gs",
      [
        "-sDEVICE=pdfwrite",
        "-dCompatibilityLevel=1.7",
        "-dPDFSETTINGS=/printer",
        "-dDetectDuplicateImages=true",
        "-dCompressFonts=true",
        "-dSubsetFonts=true",
        "-dColorImageResolution=200",
        "-dGrayImageResolution=200",
        "-dMonoImageResolution=200",
        "-dNOPAUSE",
        "-dQUIET",
        "-dBATCH",
        `-sOutputFile=${outputPath}`,
        inputPath,
      ],
      { stdio: "inherit" }
    );
    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ghostscript exited with code ${code}`));
    });
  });
}

async function applyMetadata(filePath) {
  const { readFile } = await import("node:fs/promises");
  const raw = await readFile(filePath);
  const doc = await PDFDocument.load(raw);
  doc.setTitle("Trident Energy International — Website");
  doc.setAuthor("Trident Energy International");
  doc.setSubject("Exact visual clone of the live website");
  doc.setKeywords([
    "Trident Energy",
    "Website PDF",
    "UPS",
    "BESS",
    "Critical Power",
  ]);
  doc.setCreator("Trident Energy Website PDF Generator");
  doc.setProducer("Playwright Chromium");
  await writeFile(filePath, Buffer.from(await doc.save({ useObjectStreams: true })));
}

async function main() {
  const baseUrl = normalizeBase(
    process.env.WEBSITE_PDF_BASE_URL ||
      process.env.PDF_BASE_URL ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      DEFAULT_BASE
  );

  console.log(`Base URL: ${baseUrl}`);
  console.log(`Viewport: ${VIEWPORT.width}x${VIEWPORT.height}`);

  const browser = await chromium.launch({
    headless: true,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--font-render-hinting=none",
    ],
  });

  const context = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: 1,
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36",
    reducedMotion: "reduce",
    colorScheme: "light",
  });

  const page = await context.newPage();
  page.setDefaultTimeout(120_000);

  try {
    console.log("Discovering routes…");
    const fromSitemap = await discoverFromSitemap(baseUrl);
    const fromNav = await discoverNavLinks(page, baseUrl);

    let routesSet = new Set(["/", ...fromSitemap, ...fromNav]);

    // Full crawl only when sitemap is missing/empty
    if (fromSitemap.size < 3) {
      console.log("Sitemap sparse — running full link crawl…");
      routesSet = await discoverByCrawl(page, baseUrl, [...routesSet]);
    }

    let routes = [...routesSet]
      .filter((p) => !isExcludedPath(p))
      .sort((a, b) => pathSortKey(a).localeCompare(pathSortKey(b)));

    const maxRoutes = Number(process.env.WEBSITE_PDF_MAX_ROUTES || 0);
    if (maxRoutes > 0) routes = routes.slice(0, maxRoutes);

    console.log(`Found ${routes.length} public routes`);
    for (const r of routes) console.log(`  - ${r}`);

    const pdfBuffers = [];
    for (const pathname of routes) {
      try {
        const buf = await renderRoutePdf(page, baseUrl, pathname);
        pdfBuffers.push(buf);
      } catch (err) {
        console.error(`Failed ${pathname}:`, err.message);
      }
    }

    if (pdfBuffers.length === 0) {
      throw new Error("No pages were rendered to PDF");
    }

    console.log("Merging PDF…");
    const merged = await mergePdfs(pdfBuffers);
    await mkdir(outDir, { recursive: true });
    const rawPath = `${outFile}.raw.pdf`;
    await writeFile(rawPath, merged);
    console.log(`Raw PDF ${rawPath} (${merged.length} bytes)`);

    try {
      console.log("Compressing for distribution (Ghostscript /printer @ 200dpi)…");
      await runGhostscriptCompress(rawPath, outFile);
      await unlink(rawPath);
      await applyMetadata(outFile);
    } catch (err) {
      console.warn("Ghostscript compress skipped:", err.message);
      if (existsSync(rawPath)) {
        await rename(rawPath, outFile);
      }
    }

    const { statSync } = await import("node:fs");
    const size = statSync(outFile).size;
    console.log(`Wrote ${outFile} (${size} bytes, ${pdfBuffers.length} routes)`);
  } finally {
    await context.close();
    await browser.close();
  }
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
