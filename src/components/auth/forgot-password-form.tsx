"use client";

import { useEffect, useLayoutEffect, useState } from "react";

import Link from "next/link";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { ActionButton } from "@/components/action-button";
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
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { getAuthErrorMessage } from "@/lib/auth-errors";
import { ROUTES } from "@/lib/navigation-paths";
import { emailOnlySchema } from "@/validation/auth/auth-validation";
import type { EmailOnlyValues } from "@/validation/auth/auth-validation";

// How long to wait before another link can be sent.
const RESEND_COOLDOWN_SECONDS = 60;

// ========================================
// Forgot-password form component
// ========================================
export function ForgotPasswordForm() {
  // React Hook Form 7 isn't compatible with the React Compiler; see
  // sign-up-form.tsx.
  "use no memo";

  const [error, setError] = useState<string | null>(null);
  // The email a link was sent to. Once set, the card shows "Check your email"
  // instead of the form.
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  // Seconds until another link can be sent. 0 means the button is ready.
  const [secondsLeft, setSecondsLeft] = useState(0);

  const form = useForm<EmailOnlyValues>({
    resolver: zodResolver(emailOnlySchema),
    defaultValues: { email: "" },
  });

  // Count down by one every second until 0 (same as the verify-email page).
  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1_000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  // Start fresh when the page is hidden (see sign-in-form.tsx). The countdown
  // is kept on purpose, so leaving and coming back can't skip it.
  const { reset } = form;
  useLayoutEffect(() => {
    return () => {
      reset();
      setError(null);
      setSentTo(null);
    };
  }, [reset]);

  // Returns true if the request went through.
  async function sendResetLink(email: string) {
    setError(null);

    const { error } = await authClient.requestPasswordReset({
      email,
      // Where the link in the email sends the user: Better Auth checks the
      // link, then redirects there with ?token=... (or ?error=INVALID_TOKEN).
      redirectTo: ROUTES.RESET_PASSWORD,
    });

    if (error) {
      setError(getAuthErrorMessage(error));
      return false;
    }

    setSecondsLeft(RESEND_COOLDOWN_SECONDS);
    return true;
  }

  async function onSubmit({ email }: EmailOnlyValues) {
    if (await sendResetLink(email)) {
      setSentTo(email);
    }
  }

  async function onSendAgain() {
    if (!sentTo) return;
    setSending(true);
    if (await sendResetLink(sentTo)) {
      toast.success("New link sent. Check your inbox.");
    }
    setSending(false);
  }

  function onUseDifferentEmail() {
    setError(null);
    setSentTo(null);
  }

  const cooldownLabel = `Send again in - ${secondsLeft}s`;

  return (
    <Card>
      {sentTo ? (
        <>
          <CardHeader>
            <CardTitle>Check your email</CardTitle>
            {/* Same message whether or not the email has an account, so this
                page can't be used to find out who is registered. */}
            <CardDescription>
              If an account exists for{" "}
              <span className="font-medium text-foreground">{sentTo}</span>,
              we&apos;ve sent a link to reset your password. It expires in 1
              hour.
            </CardDescription>
          </CardHeader>

          <CardContent className="gap-3">
            <ActionButton
              type="button"
              loading={sending}
              disabled={secondsLeft > 0}
              onClick={onSendAgain}
              className="w-full"
            >
              {secondsLeft > 0 ? cooldownLabel : "Send again"}
            </ActionButton>

            <Button
              type="button"
              variant="outline"
              onClick={onUseDifferentEmail}
              className="w-full"
            >
              Use a different email
            </Button>

            <FormError message={error} />
          </CardContent>
        </>
      ) : (
        <>
          <CardHeader>
            <CardTitle>Forgot your password?</CardTitle>
            <CardDescription>
              Enter your email and we&apos;ll send you a link to reset it.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
              <FieldGroup>
                <Controller
                  name="email"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                      <Input
                        {...field}
                        id={field.name}
                        type="email"
                        aria-invalid={fieldState.invalid}
                        placeholder="you@example.com"
                        autoComplete="email"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                <ActionButton
                  loading={form.formState.isSubmitting}
                  disabled={secondsLeft > 0}
                  className="w-full"
                >
                  {secondsLeft > 0 ? cooldownLabel : "Send reset link"}
                </ActionButton>

                {/* Error from the server, e.g. too many attempts */}
                <FormError message={error} />
              </FieldGroup>
            </form>
          </CardContent>
        </>
      )}

      <CardFooter className="justify-center">
        <p className="text-center text-sm text-muted-foreground">
          Remembered it?{" "}
          <Link href={ROUTES.SIGN_IN} className="underline underline-offset-4">
            Back to sign in
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
