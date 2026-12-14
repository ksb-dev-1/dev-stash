import { redirect } from "next/navigation";

import { ROUTES } from "@/lib/navigation-paths";
import { getSession } from "@/lib/session";

export async function RedirectIfSignedIn() {
  const session = await getSession();

  if (session?.user.emailVerified) {
    redirect(ROUTES.DASHBOARD);
  }

  return null;
}
