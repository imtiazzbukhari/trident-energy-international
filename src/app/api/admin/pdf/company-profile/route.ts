import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/cms/auth";
import {
  applyPdfMetadata,
  COMPANY_PROFILE_PDF_FILENAME,
  companyProfilePdfAbsolutePath,
  renderCompanyProfilePdf,
  writeCompanyProfilePdf,
} from "@/lib/generate-company-profile-pdf";
import { siteConfig } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

function resolvePrintBaseUrl(request: Request) {
  if (process.env.PDF_BASE_URL) {
    return process.env.PDF_BASE_URL.replace(/\/$/, "");
  }
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  const host =
    request.headers.get("x-forwarded-host") || request.headers.get("host");
  const proto = request.headers.get("x-forwarded-proto") || "http";
  if (host) return `${proto}://${host}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return siteConfig.url.replace(/\/$/, "");
}

/** Download the latest generated company profile PDF. */
export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const filePath = companyProfilePdfAbsolutePath();
  if (!existsSync(filePath)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "PDF not generated yet. Use Regenerate, or run npm run pdf locally.",
      },
      { status: 404 }
    );
  }

  const buffer = await readFile(filePath);
  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${COMPANY_PROFILE_PDF_FILENAME}"`,
      "Cache-Control": "no-store",
    },
  });
}

/** Regenerate the company profile PDF from live website content. */
export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const baseUrl = resolvePrintBaseUrl(request);
    let buffer = await renderCompanyProfilePdf(baseUrl);
    buffer = await applyPdfMetadata(buffer);

    let saved = false;
    try {
      await writeCompanyProfilePdf(buffer);
      saved = true;
    } catch {
      saved = false;
    }

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${COMPANY_PROFILE_PDF_FILENAME}"`,
        "Cache-Control": "no-store",
        "X-Trident-Pdf-Saved": saved ? "1" : "0",
        "X-Trident-Pdf-Source": baseUrl,
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "PDF generation failed";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
