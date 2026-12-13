import { Suspense } from "react";

import type { Metadata } from "next";

import { EmailVerified } from "@/components/auth/email-verified";
import { ResendVerificationForm } from "@/components/auth/resend-verification-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { getSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "Verify your email",
};

// Three ways to arrive here:
// 1. Right after sign-up (?email=...): "check your inbox".
// 2. From the link in the email. Success: Better Auth has verified the email
//    and signed the user in, so we show "Email verified" and move on to the
//    dashboard. Failure: Better Auth adds ?error=TOKEN_EXPIRED (or similar),
//    shown by the form.
// 3. Signed in with GitHub/Google but the email isn't verified yet
//    (getCurrentUser() sends them here).
export default function VerifyEmailPage() {
  return (
    // The session decides which card to show, and reading it needs the
    // request, so the whole card streams in inside <Suspense>.
    <Suspense fallback={<LoadingCard />}>
      <VerifyEmailContent />
    </Suspense>
  );
}

async function VerifyEmailContent() {
  const session = await getSession();

  if (session?.user.emailVerified) {
    return <EmailVerified />;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Check your email</CardTitle>
        <CardDescription>
          We sent you a link to verify your email address. Click it to finish
          setting up your account.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResendVerificationForm />
      </CardContent>
    </Card>
  );
}

function LoadingCard() {
  return (
    <Card>
      <CardContent className="items-center py-6">
        <Spinner className="size-6 text-muted-foreground" />
      </CardContent>
    </Card>
  );
}
