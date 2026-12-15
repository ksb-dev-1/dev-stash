import "server-only";

import { cache } from "react";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { ROUTES } from "@/lib/navigation-paths";

export type CurrentUser = {
  id: string;
  name: string;
  email: string;
  image: string | null;
};

export const getSession = cache(async () => {
  return auth.api.getSession({ headers: await headers() });
});

export async function getCurrentUser(): Promise<CurrentUser> {
  "use cache: private";

  const session = await getSession();

  if (!session) {
    redirect(ROUTES.SIGN_IN);
  }

  if (!session.user.emailVerified) {
    redirect(ROUTES.VERIFY_EMAIL);
  }

  const { id, name, email, image } = session.user;

  return { id, name, email, image: image ?? null };
}
