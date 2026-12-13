import { Suspense } from "react";

import type { Metadata } from "next";

import { ResetPasswordForm } from "@/components/auth/reset-password-form";
import { Card, CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";

export const metadata: Metadata = {
  title: "Reset password",
};

// No RedirectIfSignedIn here: someone who is signed in can still open a reset
// link from their email. Resetting signs the account out everywhere anyway.
export default function ResetPasswordPage() {
  return (
    // The form reads ?token= / ?error= from the URL, which needs <Suspense>.
    <Suspense fallback={<LoadingCard />}>
      <ResetPasswordForm />
    </Suspense>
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
