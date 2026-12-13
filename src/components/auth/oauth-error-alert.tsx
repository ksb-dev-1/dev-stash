"use client";

import { useSearchParams } from "next/navigation";

import { FormError } from "@/components/form-error";

// When Google/GitHub sign-in fails, Better Auth sends the user back to
// /sign-in with ?error=<code> (see errorCallbackURL in
// social-sign-in-buttons.tsx). These are the codes users are likely to hit.
const OAUTH_ERRORS: Record<string, string> = {
  // The user clicked "Cancel" on Google's or GitHub's page.
  access_denied: "Sign-in was cancelled.",
  // The email already has an account that can't be linked automatically.
  account_not_linked:
    "This email already has an account. Sign in with your email and password instead.",
  // GitHub didn't share an email address (e.g. no verified email on GitHub).
  email_not_found:
    "We couldn't get an email address from that account. Add a verified email to it and try again.",
};

// Render inside <Suspense>: it reads the URL's search params.
export function OAuthErrorAlert() {
  const error = useSearchParams().get("error");

  if (!error) return null;

  return (
    <FormError
      message={
        OAUTH_ERRORS[error] ??
        "We couldn't sign you in with that account. Please try again."
      }
    />
  );
}
