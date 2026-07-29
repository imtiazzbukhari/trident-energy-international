import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";
import { ADMIN_COOKIE } from "@/cms/constants";
import { WEBSITE_PDF_HOSTED_URL } from "@/lib/website-pdf-hosted-url";
import { WEBSITE_PDF_NAME, WEBSITE_PDF_PATH } from "@/lib/website-pdf-constants";

function secretKey() {
  const secret =
    process.env.ADMIN_SESSION_SECRET ||
    process.env.JWT_SECRET ||
    process.env.NEXTAUTH_SECRET ||
    (process.env.NODE_ENV === "production"
      ? null
      : "trident-dev-admin-secret-change-me");
  if (!secret) return null;
  return new TextEncoder().encode(secret);
}

const ROLES = new Set([
  "super_admin",
  "admin",
  "editor",
  "content_manager",
  "seo_manager",
  "viewer",
]);

async function hasAdminSession(request: NextRequest) {
  const key = secretKey();
  if (!key) return false;
  const token = request.cookies.get(ADMIN_COOKIE)?.value;
  if (!token) return false;
  try {
    const { payload } = await jwtVerify(token, key);
    return typeof payload.role === "string" && ROLES.has(payload.role);
  } catch {
    return false;
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Website PDF is hosted on Blob/CDN (not in Git / public/). Redirect the
  // legacy static path so bookmarks and the Download button keep working.
  if (
    pathname === WEBSITE_PDF_PATH ||
    pathname === `/downloads/${WEBSITE_PDF_NAME}`
  ) {
    const hosted = (
      process.env.NEXT_PUBLIC_WEBSITE_PDF_URL ||
      WEBSITE_PDF_HOSTED_URL ||
      ""
    ).trim();
    if (hosted) {
      return NextResponse.redirect(hosted, 302);
    }
  }

  const isAdminUi = pathname.startsWith("/admin");
  const isPrintUi = pathname.startsWith("/print");

  if (
    isAdminUi &&
    pathname !== "/admin/login" &&
    pathname !== "/admin/forgot-password" &&
    pathname !== "/admin/reset-password"
  ) {
    const ok = await hasAdminSession(request);
    if (!ok) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }
  }

  if (pathname === "/admin/login") {
    const ok = await hasAdminSession(request);
    if (ok) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin";
      return NextResponse.redirect(url);
    }
  }

  if (
    pathname.startsWith("/api/admin") &&
    !pathname.startsWith("/api/admin/auth/login") &&
    !pathname.startsWith("/api/admin/auth/logout") &&
    !pathname.startsWith("/api/admin/auth/forgot-password") &&
    !pathname.startsWith("/api/admin/auth/reset-password")
  ) {
    const ok = await hasAdminSession(request);
    if (!ok) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }
  }

  if (pathname.startsWith("/api/")) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      const origin = request.headers.get("origin");
      const host = request.headers.get("host");
      if (origin && host) {
        try {
          if (new URL(origin).host !== host) {
            return NextResponse.json({ ok: false }, { status: 403 });
          }
        } catch {
          return NextResponse.json({ ok: false }, { status: 403 });
        }
      }
      if (pathname === "/api/contact" && request.headers.get("x-trident-csrf") !== "1") {
        return NextResponse.json({ ok: false }, { status: 403 });
      }
    }
  }

  const requestHeaders = new Headers(request.headers);
  if (isAdminUi) {
    requestHeaders.set("x-trident-admin", "1");
  }
  if (isPrintUi) {
    requestHeaders.set("x-trident-print", "1");
  }

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });
  response.headers.set("X-Request-Id", crypto.randomUUID());
  return response;
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/api/:path*", "/print", "/print/:path*"],
};
