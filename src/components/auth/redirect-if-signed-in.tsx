import { redirect } from "next/navigation";

import { ROUTES } from "@/lib/navigation-paths";
import { getSession } from "@/lib/session";

// Sends visitors who are already signed in (with a verified email) to the
// dashboard, so they don't see sign-up or "check your email" again.
//
// It uses the full session check, not just the cookie, so a stale cookie can't
// cause a redirect loop. Render it inside <Suspense>: it reads the request.
export async function RedirectIfSignedIn() {
  const session = await getSession();

  if (session?.user.emailVerified) {
    redirect(ROUTES.DASHBOARD);
  }

  return null;
}
