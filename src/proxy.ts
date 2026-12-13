import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { getSessionCookie } from "better-auth/cookies";

import { ROUTES } from "@/lib/navigation-paths";

// Pages anyone can open. Every other page needs a session cookie.
const PUBLIC_ROUTES: string[] = [
  ROUTES.HOME,
  ROUTES.SIGN_IN,
  ROUTES.SIGN_UP,
  ROUTES.VERIFY_EMAIL,
  ROUTES.FORGOT_PASSWORD,
  ROUTES.RESET_PASSWORD,
];

// Runs before every request that `config.matcher` (below) lets through.
//
// A quick, optimistic check: it only looks for the session cookie and never
// touches the database. Next.js: Proxy runs on every route, including
// prefetches, so "avoid database checks to prevent performance issues".
//
// It does NOT verify the cookie, so on its own it is not a security check.
// Pages do the real check with getCurrentUser() / getSession() from
// "@/lib/session".
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (PUBLIC_ROUTES.includes(pathname)) {
    return NextResponse.next();
  }

  if (!getSessionCookie(request)) {
    return NextResponse.redirect(new URL(ROUTES.SIGN_IN, request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Skip API routes (including /api/auth), Next.js internals and files such as
  // /favicon.ico or /next.svg (any path with a dot).
  matcher: ["/((?!api|_next/static|_next/image|.*\\..*).*)"],
};
