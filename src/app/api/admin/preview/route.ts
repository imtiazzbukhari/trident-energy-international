import { NextResponse } from "next/server";
import { getAdminSession } from "@/cms/auth";

/** Sets a short-lived preview cookie and redirects to the public path. */
export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  const path = new URL(request.url).searchParams.get("path") || "/";
  const safePath = path.startsWith("/") ? path : `/${path}`;
  const response = NextResponse.redirect(new URL(safePath, request.url));
  response.cookies.set("trident_preview", "1", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 30,
  });
  return response;
}
