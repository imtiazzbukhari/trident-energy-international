/**
 * Upload the local Website PDF to Vercel Blob.
 *
 * Mode A (preferred when BLOB_READ_WRITE_TOKEN is set locally):
 *   Direct put() → writes src/lib/website-pdf-hosted-url.ts
 *
 * Mode B (no local token — uses production Blob via client upload):
 *   ADMIN_USERNAME + ADMIN_PASSWORD (+ optional WEBSITE_PDF_UPLOAD_BASE)
 *   → login → @vercel/blob/client upload → CMS stores URL
 *
 * Usage:
 *   npm run website-pdf:upload
 *   WEBSITE_PDF_UPLOAD_BASE=https://trident-energy-international.vercel.app \
 *     ADMIN_USERNAME=... ADMIN_PASSWORD=... npm run website-pdf:upload
 */

import { readFile, writeFile, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { put } from "@vercel/blob";
import { upload } from "@vercel/blob/client";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const pdfName = "Trident-Energy-International-Website.pdf";
const pdfPath = path.join(root, "public", "downloads", pdfName);
const blobPathname = `downloads/${pdfName}`;
const hostedUrlFile = path.join(root, "src", "lib", "website-pdf-hosted-url.ts");

async function loadEnvLocal() {
  try {
    const raw = await readFile(path.join(root, ".env.local"), "utf8");
    for (const line of raw.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq <= 0) continue;
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (!process.env[key]) process.env[key] = val;
    }
  } catch {
    /* optional */
  }
}

async function writeHostedUrl(url) {
  const source = `/**
 * Public CDN / Blob URL for the Website PDF (not stored in Git).
 * Updated by \`npm run website-pdf:upload\` after a local generate + upload.
 * Leave empty until the first successful upload.
 */
export const WEBSITE_PDF_HOSTED_URL = ${JSON.stringify(url)};
`;
  await writeFile(hostedUrlFile, source, "utf8");
  console.log(`Wrote ${hostedUrlFile}`);
}

async function uploadDirect(token, buffer) {
  console.log(
    `Direct Blob upload (${(buffer.length / 1024 / 1024).toFixed(2)} MB) → ${blobPathname}`
  );
  const blob = await put(blobPathname, buffer, {
    access: "public",
    contentType: "application/pdf",
    addRandomSuffix: false,
    allowOverwrite: true,
    token,
  });
  return blob.url;
}

async function uploadViaProduction(buffer) {
  const base = (
    process.env.WEBSITE_PDF_UPLOAD_BASE ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://trident-energy-international.vercel.app"
  ).replace(/\/$/, "");
  const username = process.env.ADMIN_USERNAME || "";
  const password = process.env.ADMIN_PASSWORD || "";
  if (!username || !password) {
    throw new Error(
      "No BLOB_READ_WRITE_TOKEN. For production client upload set ADMIN_USERNAME and ADMIN_PASSWORD."
    );
  }

  console.log(`Logging in to ${base} as ${username}…`);
  const loginRes = await fetch(`${base}/api/admin/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  if (!loginRes.ok) {
    const err = await loginRes.text();
    throw new Error(`Admin login failed (${loginRes.status}): ${err}`);
  }

  const cookie = loginRes.headers.getSetCookie?.()?.join("; ") ||
    loginRes.headers.get("set-cookie") ||
    "";
  if (!cookie) {
    throw new Error("Admin login succeeded but no session cookie was returned.");
  }

  console.log(
    `Client upload via ${base}/api/admin/pdf/website/upload (${(buffer.length / 1024 / 1024).toFixed(2)} MB)…`
  );

  const blob = await upload(blobPathname, buffer, {
    access: "public",
    contentType: "application/pdf",
    handleUploadUrl: `${base}/api/admin/pdf/website/upload`,
    clientPayload: JSON.stringify({ source: "website-pdf:upload" }),
    headers: {
      Cookie: cookie.split(",").map((c) => c.split(";")[0].trim()).join("; "),
    },
  });

  return blob.url;
}

async function main() {
  await loadEnvLocal();
  await access(pdfPath);
  const buffer = await readFile(pdfPath);

  let url;
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    url = await uploadDirect(process.env.BLOB_READ_WRITE_TOKEN, buffer);
  } else {
    url = await uploadViaProduction(buffer);
  }

  console.log(`Uploaded: ${url}`);
  await writeHostedUrl(url);
  console.log(
    "Done. If URL was stored in CMS via production upload, Download works after refresh. " +
      "If only hosted-url.ts was written, commit that file and redeploy."
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
