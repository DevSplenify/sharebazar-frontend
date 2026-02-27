/**
 * Next.js 16 Proxy – edge-level auth guard.
 *
 * Every request (except static assets & NextAuth API) is checked for a valid
 * JWT. Unauthenticated users are redirected to /sign-in; authenticated users
 * trying to reach public auth pages are bounced to /dashboard.
 */
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { isPublicPath } from "@/auth";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  console.log("🛡️ [PROXY] Request to:", pathname);

  const token = await getToken({
    req: request,
    secret: process.env.AUTH_SECRET,
    secureCookie: request.nextUrl.protocol === "https:",
  });
  const isAuthenticated = !!token;
  console.log("🛡️ [PROXY] Token found:", isAuthenticated);
  if (token) {
    console.log("🛡️ [PROXY] Token data:", { id: token.id, email: token.email });
  }

  // Authenticated users shouldn't see sign-in pages
  if (isPublicPath(pathname)) {
    console.log("🛡️ [PROXY] Public path detected");
    if (isAuthenticated) {
      console.log("🛡️ [PROXY] Authenticated user on public path, redirecting to dashboard");
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    console.log("🛡️ [PROXY] Allowing access to public path");
    return NextResponse.next();
  }

  // Unauthenticated users can only see public pages
  if (!isAuthenticated) {
    console.log("🛡️ [PROXY] Unauthenticated user on protected path, redirecting to sign-in");
    const signInUrl = new URL("/sign-in", request.url);
    signInUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(signInUrl);
  }

  console.log("🛡️ [PROXY] Authenticated user, allowing access");
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api/auth|_next/static|_next/image|favicon\\.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|mp4|webm|ogg|mp3|wav)$).*)",
  ],
};
