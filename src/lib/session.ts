import { cache } from "react";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import "server-only";

import { auth } from "@/lib/auth";
import { ROUTES } from "@/lib/navigation-paths";

// The server's way to ask "who is signed in?" (Next's Data Access Layer pattern).
// Server Components, Server Actions and Route Handlers import from here. Client
// Components use `authClient` from "@/lib/auth-client" instead.
//
// With cacheComponents, a Server Component that calls either function must sit
// inside <Suspense>, because it reads the request's headers.

// Only what pages need. Anything a Server Component returns can end up in the
// HTML sent to the browser, so the full session and user rows stay here.
export type CurrentUser = {
  id: string;
  name: string;
  email: string;
  image: string | null;
};

// Full check: reads the session cookie, verifies its signature and looks the
// session up in the database. Returns null when nobody is signed in, or when the
// session has expired or been revoked.
//
// React's cache(): during one page render, every component that calls this
// shares a single lookup. Server Actions and Route Handlers aren't render
// passes, so there every call runs the full check, which is what authorizing
// each request needs.
export const getSession = cache(async () => {
  return auth.api.getSession({ headers: await headers() });
});

// For pages that require a signed-in user: returns the user, or redirects to
// /sign-in (not signed in) or /verify-email (signed in, email not verified yet).
//
// "use cache: private": calls within one request share one result, and the
// rendered output may stay in this browser's router cache (5 minutes by default)
// so navigations are instant. It is never stored in a server cache. redirect()
// throws, so a signed-out result is never cached.
export async function getCurrentUser(): Promise<CurrentUser> {
  "use cache: private";

  const session = await getSession();

  if (!session) {
    redirect(ROUTES.SIGN_IN);
  }

  // Email/password users can't sign in before verifying, but GitHub/Google can
  // report an email as unverified and still create a session.
  if (!session.user.emailVerified) {
    redirect(ROUTES.VERIFY_EMAIL);
  }

  const { id, name, email, image } = session.user;

  return { id, name, email, image: image ?? null };
}
