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

export default function VerifyEmailPage() {
  return (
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
