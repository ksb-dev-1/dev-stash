"use client";

import { useState, useTransition } from "react";

import { useRouter } from "next/navigation";

import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";
import { getAuthErrorMessage } from "@/lib/auth-errors";
import { ROUTES } from "@/lib/navigation-paths";

// Signs the user out, then goes to /sign-in. `signingOut` stays true until
// that page has loaded, so a button can show a spinner the whole time.
export function useSignOut() {
  const router = useRouter();
  const [requesting, setRequesting] = useState(false);
  const [isPending, startTransition] = useTransition();

  async function signOut() {
    setRequesting(true);

    // Deletes the session in the database and clears the cookie. It also
    // updates authClient.useSession(), so the navbar switches to "Sign in".
    const { error } = await authClient.signOut();

    if (error) {
      toast.error(getAuthErrorMessage(error));
      setRequesting(false);
      return;
    }

    toast.success("Signed out.");

    startTransition(() => {
      // replace(): the Back button shouldn't return to a signed-in page.
      router.replace(ROUTES.SIGN_IN);
      // Empties the browser's router cache, which may still hold signed-in
      // pages (getCurrentUser uses "use cache: private").
      router.refresh();
    });

    setRequesting(false);
  }

  return { signOut, signingOut: requesting || isPending };
}
