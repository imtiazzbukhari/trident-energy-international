import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/cms/auth";
import {
  WEBSITE_PDF_NAME,
  WEBSITE_PDF_PATH,
} from "@/lib/website-pdf-constants";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

function pdfAbsolutePath() {
  return path.join(process.cwd(), "public", "downloads", WEBSITE_PDF_NAME);
}

function runWebsitePdfScript(baseUrl: string) {
  return new Promise<void>((resolve, reject) => {
    const child = spawn(
      process.execPath,
      [path.join(process.cwd(), "scripts", "generate-website-pdf.mjs")],
      {
        cwd: process.cwd(),
        env: {
          ...process.env,
          WEBSITE_PDF_BASE_URL: baseUrl,
        },
        stdio: ["ignore", "pipe", "pipe"],
      }
    );

    let stderr = "";
    child.stdout?.on("data", (chunk: Buffer) => {
      process.stdout.write(chunk);
    });
    child.stderr?.on("data", (chunk: Buffer) => {
      stderr += chunk.toString();
      process.stderr.write(chunk);
    });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(stderr || `website-pdf exited with code ${code}`));
    });
  });
}

function resolveBaseUrl(request: Request) {
  if (process.env.WEBSITE_PDF_BASE_URL) {
    return process.env.WEBSITE_PDF_BASE_URL.replace(/\/$/, "");
  }
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  const host =
    request.headers.get("x-forwarded-host") || request.headers.get("host");
  const proto = request.headers.get("x-forwarded-proto") || "http";
  if (host) return `${proto}://${host}`;
  return "https://trident-energy-international.vercel.app";
}

/** Download the latest website PDF clone. */
export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const filePath = pdfAbsolutePath();
  if (!existsSync(filePath)) {
    return NextResponse.json(
      {
        ok: false,
        error: `PDF not found. Run npm run website-pdf or use Generate Website PDF.`,
        path: WEBSITE_PDF_PATH,
      },
      { status: 404 }
    );
  }

  const buffer = await readFile(filePath);
  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${WEBSITE_PDF_NAME}"`,
      "Cache-Control": "no-store",
    },
  });
}

/**
 * Regenerate an exact visual clone of the live website as PDF.
 * Prefer local/CI (`npm run website-pdf`). On Vercel this may time out for large sites.
 */
export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  if (process.env.VERCEL) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Full website PDF generation is too large for Vercel serverless. Run `npm run website-pdf` locally (or in CI), commit the file, then Download.",
      },
      { status: 503 }
    );
  }

  try {
    const baseUrl = resolveBaseUrl(request);
    await runWebsitePdfScript(baseUrl);
    const buffer = await readFile(pdfAbsolutePath());
    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${WEBSITE_PDF_NAME}"`,
        "Cache-Control": "no-store",
        "X-Trident-Pdf-Source": baseUrl,
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Website PDF generation failed";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
