/**
 * Exact visual clone of the live website as a single PDF (Chrome desktop 1920px).
 *
 * Strategy:
 * - Render each route in Playwright at 1920px with screen media
 * - Wait for fonts, images, network idle, lazy content
 * - Force animation wrappers to opacity:1 (Framer Motion / GSAP leave
 *   mid-page content invisible even when DOM text is present)
 * - Unfix sticky/fixed chrome so Chromium does not reprint the header
 *   onto blank trailing sheets
 * - Capture a full-page screenshot at the true screen layout (height =
 *   scrollHeight) and embed it as ONE continuous PDF page via pdf-lib
 * - Also attempt Chromium page.pdf with headroom for selectable text; use it
 *   only when it yields exactly one page and does not exceed content height
 *   by an unreasonable margin — otherwise keep the screenshot page
 * - Merge all routes into one PDF
 *
 * Usage:
 *   npm run website-pdf
 *   WEBSITE_PDF_BASE_URL=https://trident-energy-international.vercel.app npm run website-pdf
 *   WEBSITE_PDF_BASE_URL=http://127.0.0.1:3000 npm run website-pdf
 */

import { mkdir, writeFile, rename, unlink, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import { PDFDocument } from "pdf-lib";
import { tmpdir } from "node:os";
import { randomBytes } from "node:crypto";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "public", "downloads");
const outFile = path.join(outDir, "Trident-Energy-International-Website.pdf");

const DEFAULT_BASE = "https://trident-energy-international.vercel.app";
const VIEWPORT = { width: 1920, height: 1080 };
/** Chromium practical ceiling for a single PDF page height (CSS px). */
const MAX_PDF_PAGE_HEIGHT_PX = 20000;

const EXCLUDE_PREFIXES = [
  "/admin",
  "/api",
  "/print",
  "/offline",
  "/_next",
  "/downloads",
];

const EXCLUDE_EXACT = new Set(["/icon.png", "/robots.txt", "/sitemap.xml"]);

/** Screen-accurate color rendering only — no layout/print redesign. */
const SCREEN_PDF_CSS = `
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

async function waitForNetworkIdle(page, timeoutMs = 30000) {
  try {
    await page.waitForLoadState("networkidle", { timeout: timeoutMs });
  } catch {
    console.warn("    networkidle timeout — continuing after settle");
  }
}

async function waitForPageReady(page) {
  await page.waitForSelector("body", { timeout: 60_000 });
  await waitForNetworkIdle(page, 45000);

  // Fonts
  await page.evaluate(async () => {
    if (document.fonts?.ready) {
      await Promise.race([
        document.fonts.ready,
        new Promise((r) => setTimeout(r, 10000)),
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
      await delay(100);
    }
    window.scrollTo(0, height);
    await delay(250);
    window.scrollTo(0, 0);
    await delay(250);
  });

  // Nudge horizontal carousels so off-screen cards/images load
  await page.evaluate(async () => {
    const delay = (ms) => new Promise((r) => setTimeout(r, ms));
    const scrollers = [
      ...document.querySelectorAll(
        ".scroll-x, .te-scroll, [class*='overflow-x-auto']"
      ),
    ];
    for (const el of scrollers) {
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) continue;
      el.scrollLeft = max;
      await delay(150);
      el.scrollLeft = 0;
      await delay(150);
    }
  });

  // Kill scroll-driven animation engines so they cannot re-hide content
  await page.evaluate(() => {
    try {
      const st = window.ScrollTrigger;
      if (st?.getAll) st.getAll().forEach((t) => t.kill?.());
    } catch {
      /* ignore */
    }
    try {
      window.gsap?.globalTimeline?.clear?.();
    } catch {
      /* ignore */
    }
  });

  // Force reveal elements to final visible state (GSAP data-reveal + Framer wrappers)
  await page.evaluate(() => {
    document
      .querySelectorAll("[data-reveal], [data-reveal-card], [data-footer-reveal]")
      .forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });

    // Framer Motion / intersection reveals often leave opacity:0 wrappers without data-reveal
    document.querySelectorAll("main *").forEach((el) => {
      const cs = window.getComputedStyle(el);
      if (cs.opacity === "0" || cs.visibility === "hidden") {
        const text = (el.textContent || "").trim();
        const hasMedia = Boolean(el.querySelector?.("img, video, svg"));
        if (text.length > 0 || hasMedia) {
          el.style.setProperty("opacity", "1", "important");
          el.style.setProperty("visibility", "visible", "important");
          el.style.setProperty("transform", "none", "important");
        }
      }
    });

    // Fixed/sticky chrome reprints on Chromium's phantom trailing PDF sheets.
    // Absolute positioning keeps the header in the first viewport only.
    document.querySelectorAll("header, nav, [class*='fixed']").forEach((el) => {
      const cs = window.getComputedStyle(el);
      if (cs.position === "fixed" || cs.position === "sticky") {
        el.style.setProperty("position", "absolute", "important");
      }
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
              setTimeout(done, 5000);
            } catch {
              done();
            }
          })
      )
    );
  });

  // Images (incl. lazy / next/image)
  await page.evaluate(async () => {
    const imgs = [...document.images];
    await Promise.all(
      imgs.map((img) => {
        try {
          if (img.loading === "lazy") img.loading = "eager";
        } catch {
          /* ignore */
        }
        if (img.complete && img.naturalWidth > 0) return Promise.resolve();
        return new Promise((resolve) => {
          const done = () => resolve(undefined);
          img.addEventListener("load", done, { once: true });
          img.addEventListener("error", done, { once: true });
          setTimeout(done, 8000);
        });
      })
    );
  });

  await waitForNetworkIdle(page, 15000);

  // Hide transient route loader if present
  await page.evaluate(() => {
    document
      .querySelectorAll('[aria-hidden="true"].pointer-events-none')
      .forEach((el) => {
        if (el.querySelector?.("img[src*='logo']")) {
          el.style.display = "none";
        }
      });
  });

  // Final layout settle
  await new Promise((r) => setTimeout(r, 800));
}

async function measureScrollHeight(page) {
  return page.evaluate((minH) => {
    const body = document.body;
    const doc = document.documentElement;
    const bottoms = [];
    for (const el of document.querySelectorAll("body *")) {
      if (bottoms.length > 8000) break;
      const r = el.getBoundingClientRect();
      if (r.height <= 0 && r.width <= 0) continue;
      bottoms.push(r.bottom + window.scrollY);
    }
    const contentBottom = bottoms.length ? Math.max(...bottoms) : 0;
    return Math.max(
      contentBottom,
      body.scrollHeight,
      body.offsetHeight,
      doc.clientHeight,
      doc.scrollHeight,
      doc.offsetHeight,
      minH
    );
  }, VIEWPORT.height);
}

async function pdfFromScreenshot(page, scrollHeight) {
  // JPEG keeps memory/disk far lower than PNG for full-page photo-heavy routes
  const shot = await page.screenshot({
    fullPage: true,
    type: "jpeg",
    quality: Math.min(
      92,
      Math.max(40, Number(process.env.WEBSITE_PDF_JPEG_QUALITY || 70) || 70)
    ),
    animations: "disabled",
  });
  const doc = await PDFDocument.create();
  const image = await doc.embedJpg(shot);
  const widthPt = (VIEWPORT.width * 72) / 96;
  const heightPt = (image.height * widthPt) / image.width;
  const pdfPage = doc.addPage([widthPt, heightPt]);
  pdfPage.drawImage(image, {
    x: 0,
    y: 0,
    width: widthPt,
    height: heightPt,
  });
  const pdf = Buffer.from(await doc.save({ useObjectStreams: true }));
  return {
    pdf,
    scrollHeight,
    mode: "screenshot",
    paperHeightPx: Math.round((image.height * VIEWPORT.width) / image.width),
    pageCount: 1,
  };
}

async function pdfFromChromium(page, scrollHeight) {
  /*
   * Chromium page.pdf() at exact scrollHeight often emits a 2nd blank/header
   * sheet. A modest headroom factor yields a single continuous page while
   * preserving selectable text / vector text.
   */
  const factors = [1.2, 1.35, 1.5];
  for (const factor of factors) {
    const paperHeightPx = Math.min(
      MAX_PDF_PAGE_HEIGHT_PX,
      Math.max(VIEWPORT.height, Math.ceil(scrollHeight * factor) + 2)
    );
    const buf = await page.pdf({
      width: `${VIEWPORT.width}px`,
      height: `${paperHeightPx}px`,
      printBackground: true,
      preferCSSPageSize: false,
      margin: { top: "0", right: "0", bottom: "0", left: "0" },
      scale: 1,
    });
    const doc = await PDFDocument.load(buf);
    const pageCount = doc.getPageCount();
    if (pageCount === 1) {
      return {
        pdf: Buffer.from(await doc.save({ useObjectStreams: true })),
        scrollHeight,
        mode: `page.pdf@${factor}`,
        paperHeightPx,
        pageCount: 1,
      };
    }
    console.warn(
      `    page.pdf factor=${factor} → ${pageCount} pages (want 1); retrying…`
    );
  }
  return null;
}

async function renderRoutePdf(page, baseUrl, pathname) {
  const url = `${baseUrl}${pathname === "/" ? "/" : pathname}`;
  console.log(`  Rendering ${pathname}`);

  // Screen media — match Chrome desktop painting
  await page.emulateMedia({ media: "screen" });

  await page.goto(url, { waitUntil: "load", timeout: 120_000 });
  await waitForPageReady(page);

  await page.addStyleTag({ content: SCREEN_PDF_CSS });
  await windowScrollToTop(page);

  const scrollHeight = await measureScrollHeight(page);

  /*
   * Primary: full-page screenshot → one PDF page whose height tracks the
   * rendered scrollHeight (exact visual clone; no 1080px slicing).
   *
   * Optional (WEBSITE_PDF_NATIVE=1): Chromium page.pdf with headroom for
   * selectable text when it emits exactly one page.
   */
  const preferNative = process.env.WEBSITE_PDF_NATIVE === "1";
  if (preferNative) {
    const native = await pdfFromChromium(page, scrollHeight);
    if (native && native.pageCount === 1) {
      console.log(
        `    scrollHeight=${scrollHeight}px mode=${native.mode} paper=${native.paperHeightPx}px → ${native.pageCount} PDF page (selectable text)`
      );
      return native;
    }
    console.warn("    page.pdf unavailable/paginated — using screenshot embed");
  }

  const screenshotResult = await pdfFromScreenshot(page, scrollHeight);
  console.log(
    `    scrollHeight=${scrollHeight}px mode=${screenshotResult.mode} paper=${screenshotResult.paperHeightPx}px → ${screenshotResult.pageCount} PDF page`
  );
  return screenshotResult;
}

function windowScrollToTop(page) {
  return page.evaluate(() => window.scrollTo(0, 0));
}

async function mergePdfFiles(filePaths, routeMeta = []) {
  const merged = await PDFDocument.create();
  let index = 0;
  for (const filePath of filePaths) {
    const { readFile } = await import("node:fs/promises");
    const buf = await readFile(filePath);
    const doc = await PDFDocument.load(buf);
    const pageCount = doc.getPageCount();
    const route = routeMeta[index]?.pathname || `#${index + 1}`;
    if (pageCount !== 1) {
      console.warn(
        `  Warning: route ${route} produced ${pageCount} PDF pages (expected 1)`
      );
    }
    const pages = await merged.copyPages(doc, [0]);
    merged.addPage(pages[0]);
    index += 1;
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
    // Override with WEBSITE_PDF_DPR (default 1 for smaller uploads; use 2 for print quality)
    deviceScaleFactor: Math.min(
      2,
      Math.max(1, Number(process.env.WEBSITE_PDF_DPR || 1) || 1)
    ),
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36",
    reducedMotion: "reduce",
    colorScheme: "light",
  });

  const page = await context.newPage();
  page.setDefaultTimeout(120_000);
  // Prefer screen rendering for the entire session
  await page.emulateMedia({ media: "screen" });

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

    const workDir = path.join(
      tmpdir(),
      `trident-website-pdf-${randomBytes(6).toString("hex")}`
    );
    await mkdir(workDir, { recursive: true });
    const pdfFiles = [];
    const routeMeta = [];

    try {
      for (let i = 0; i < routes.length; i += 1) {
        const pathname = routes[i];
        try {
          const { pdf, scrollHeight, mode, paperHeightPx } = await renderRoutePdf(
            page,
            baseUrl,
            pathname
          );
          const safe = pathname === "/" ? "home" : pathname.replace(/\//g, "_");
          const filePath = path.join(
            workDir,
            `${String(i).padStart(3, "0")}-${safe}.pdf`
          );
          await writeFile(filePath, pdf);
          pdfFiles.push(filePath);
          routeMeta.push({ pathname, scrollHeight, mode, paperHeightPx });
        } catch (err) {
          console.error(`Failed ${pathname}:`, err.message);
        }
      }

      if (pdfFiles.length === 0) {
        throw new Error("No pages were rendered to PDF");
      }

      console.log("Merging PDF (1 continuous page per route)…");
      const merged = await mergePdfFiles(pdfFiles, routeMeta);
      await mkdir(outDir, { recursive: true });
      const rawPath = `${outFile}.raw.pdf`;
      await writeFile(rawPath, merged);
      console.log(`Raw PDF ${rawPath} (${merged.length} bytes)`);

      try {
        console.log(
          "Compressing for distribution (Ghostscript /printer @ 200dpi)…"
        );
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
      console.log(
        `Wrote ${outFile} (${size} bytes, ${pdfFiles.length} routes / PDF pages)`
      );
      console.log("Route → scrollHeight / mode:");
      for (const m of routeMeta) {
        console.log(
          `  ${m.pathname} → ${m.scrollHeight}px (${m.mode}, paper ${m.paperHeightPx}px)`
        );
      }
    } finally {
      await rm(workDir, { recursive: true, force: true }).catch(() => {});
    }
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
