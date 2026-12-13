"use client";

import { useLayoutEffect, useState, useTransition } from "react";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { ActionButton } from "@/components/action-button";
import { PasswordField } from "@/components/auth/password-field";
import { FormError } from "@/components/form-error";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import { authClient } from "@/lib/auth-client";
import { getAuthErrorMessage } from "@/lib/auth-errors";
import { ROUTES } from "@/lib/navigation-paths";
import { resetPasswordSchema } from "@/validation/auth/auth-validation";
import type { ResetPasswordValues } from "@/validation/auth/auth-validation";

// The link in the reset email goes to Better Auth first. It checks the link,
// then sends the user here with:
// - ?token=...              the link is valid: show the new-password form
// - ?error=INVALID_TOKEN    the link expired or was already used
// Render inside <Suspense>: it reads the URL's search params.
export function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const linkError = searchParams.get("error");
  // Also set if the link expires between opening the page and submitting.
  const [linkExpired, setLinkExpired] = useState(false);

  if (!token || linkError || linkExpired) {
    return <InvalidLinkCard />;
  }

  return (
    <NewPasswordForm token={token} onLinkExpired={() => setLinkExpired(true)} />
  );
}

// ========================================
// New-password form
// ========================================
function NewPasswordForm({
  token,
  onLinkExpired,
}: {
  token: string;
  onLinkExpired: () => void;
}) {
  // React Hook Form 7 isn't compatible with the React Compiler; see
  // sign-up-form.tsx.
  "use no memo";

  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const form = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      newPassword: "",
      passwordConfirmation: "",
    },
  });

  // Clear the passwords and any old error when the page is hidden (see
  // sign-in-form.tsx).
  const { reset } = form;
  useLayoutEffect(() => {
    return () => {
      reset();
      setError(null);
    };
  }, [reset]);

  async function onSubmit({ newPassword }: ResetPasswordValues) {
    setError(null);

    // The server checks the password rules before using up the link (the
    // hook in auth.ts), so a rejected password can be fixed and resubmitted.
    const { error } = await authClient.resetPassword({ newPassword, token });

    if (error) {
      if (error.code === "INVALID_TOKEN") {
        onLinkExpired();
        return;
      }
      setError(getAuthErrorMessage(error));
      return;
    }

    // Better Auth has also signed this account out everywhere
    // (revokeSessionsOnPasswordReset), so the user signs in again.
    toast.success("Password updated. Sign in with your new password.");

    startTransition(() => {
      // replace(): the Back button shouldn't return to a used reset link.
      router.replace(ROUTES.SIGN_IN);
      // Empties the browser's router cache, in case it still holds
      // signed-in pages from before the reset.
      router.refresh();
    });
  }

  const loading = form.formState.isSubmitting || isPending;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Set a new password</CardTitle>
        <CardDescription>
          Choose a new password for your account.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
          <FieldGroup>
            <Controller
              name="newPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <PasswordField
                  field={field}
                  fieldState={fieldState}
                  label="New password"
                  placeholder="At least 8 characters"
                  autoComplete="new-password"
                />
              )}
            />

            <Controller
              name="passwordConfirmation"
              control={form.control}
              render={({ field, fieldState }) => (
                <PasswordField
                  field={field}
                  fieldState={fieldState}
                  label="Confirm new password"
                  placeholder="Type it again"
                  autoComplete="new-password"
                />
              )}
            />

            <ActionButton loading={loading} className="w-full">
              Update password
            </ActionButton>

            {/* Error from the server, e.g. a password the rules reject */}
            <FormError message={error} />
          </FieldGroup>
        </form>
      </CardContent>

      <BackToSignInFooter />
    </Card>
  );
}

// ========================================
// Expired or used link
// ========================================
function InvalidLinkCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Link expired</CardTitle>
        <CardDescription>
          Reset links work once and expire after 1 hour.
        </CardDescription>
      </CardHeader>

      <CardContent className="gap-4">
        <FormError message="This password reset link has expired or was already used." />

        <Button
          className="w-full"
          nativeButton={false}
          render={<Link href={ROUTES.FORGOT_PASSWORD} replace />}
        >
          Request a new link
        </Button>
      </CardContent>

      <BackToSignInFooter />
    </Card>
  );
}

function BackToSignInFooter() {
  return (
    <CardFooter className="justify-center">
      <p className="text-center text-sm text-muted-foreground">
        <Link href={ROUTES.SIGN_IN} className="underline underline-offset-4">
          Back to sign in
        </Link>
      </p>
    </CardFooter>
  );
}
