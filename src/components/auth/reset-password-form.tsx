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
import { resetPasswordSchema } from "@/validation/auth-validation";
import type { ResetPasswordValues } from "@/validation/auth-validation";

export function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const linkError = searchParams.get("error");
  const [linkExpired, setLinkExpired] = useState(false);

  if (!token || linkError || linkExpired) {
    return <InvalidLinkCard />;
  }

  return (
    <NewPasswordForm token={token} onLinkExpired={() => setLinkExpired(true)} />
  );
}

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

  const { reset } = form;

  useLayoutEffect(() => {
    return () => {
      reset();
      setError(null);
    };
  }, [reset]);

  async function onSubmit({ newPassword }: ResetPasswordValues) {
    setError(null);

    const { error } = await authClient.resetPassword({ newPassword, token });

    if (error) {
      if (error.code === "INVALID_TOKEN") {
        onLinkExpired();
        return;
      }
      setError(getAuthErrorMessage(error));
      return;
    }

    toast.success("Password updated. Sign in with your new password.");

    startTransition(() => {
      router.replace(ROUTES.SIGN_IN);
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

            <FormError message={error} />
          </FieldGroup>
        </form>
      </CardContent>

      <BackToSignInFooter />
    </Card>
  );
}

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
