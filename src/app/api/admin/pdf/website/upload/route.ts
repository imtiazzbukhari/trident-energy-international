import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/cms/auth";
import { updateDatabase } from "@/cms/store";
import {
  WEBSITE_PDF_BLOB_PATHNAME,
  WEBSITE_PDF_NAME,
} from "@/lib/website-pdf-constants";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Client-side upload handshake for the Website PDF.
 * The browser/script uploads directly to Vercel Blob (bypasses serverless body limits).
 */
export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json(
      {
        ok: false,
        error: "BLOB_READ_WRITE_TOKEN is not configured on this deployment.",
      },
      { status: 503 }
    );
  }

  let body: HandleUploadBody;
  try {
    body = (await request.json()) as HandleUploadBody;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  try {
    const jsonResponse = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        const normalized = pathname.replace(/^\//, "");
        if (normalized !== WEBSITE_PDF_BLOB_PATHNAME) {
          throw new Error(
            `Invalid pathname. Expected ${WEBSITE_PDF_BLOB_PATHNAME}`
          );
        }
        return {
          allowedContentTypes: ["application/pdf"],
          allowOverwrite: true,
          addRandomSuffix: false,
          tokenPayload: JSON.stringify({
            by: session.sub,
            name: WEBSITE_PDF_NAME,
          }),
        };
      },
      onUploadCompleted: async ({ blob }) => {
        await updateDatabase((db) => {
          db.settings.websitePdfUrl = blob.url;
          db.settings.updatedAt = new Date().toISOString();
        });
      },
    });

    return NextResponse.json(jsonResponse);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Upload handshake failed";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }
}
