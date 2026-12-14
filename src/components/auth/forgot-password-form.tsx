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
import { emailOnlySchema } from "@/validation/auth-validation";
import type { EmailOnlyValues } from "@/validation/auth-validation";

const RESEND_COOLDOWN_SECONDS = 60;

type SendResetLink = (email: string) => Promise<string | null>;

export function ForgotPasswordForm() {
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(0);

  // Count down by one every second until it reaches 0.
  useEffect(() => {
    if (secondsLeft <= 0) return;

    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1_000);

    return () => clearTimeout(timer);
  }, [secondsLeft]);

  useLayoutEffect(() => {
    return () => setSentTo(null);
  }, []);

  async function sendResetLink(email: string) {
    const { error } = await authClient.requestPasswordReset({
      email,
      redirectTo: ROUTES.RESET_PASSWORD,
    });

    if (error) {
      return getAuthErrorMessage(error);
    }

    setSecondsLeft(RESEND_COOLDOWN_SECONDS);

    return null;
  }

  return (
    <Card>
      {sentTo === null ? (
        <EmailStep
          secondsLeft={secondsLeft}
          sendResetLink={sendResetLink}
          onSent={setSentTo}
        />
      ) : (
        <CheckEmailStep
          email={sentTo}
          secondsLeft={secondsLeft}
          sendResetLink={sendResetLink}
          onUseDifferentEmail={() => setSentTo(null)}
        />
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

function EmailStep({
  secondsLeft,
  sendResetLink,
  onSent,
}: {
  secondsLeft: number;
  sendResetLink: SendResetLink;
  onSent: (email: string) => void;
}) {
  // React Hook Form 7 isn't compatible with the React Compiler; see
  // sign-up-form.tsx.
  "use no memo";

  const [error, setError] = useState<string | null>(null);

  const form = useForm<EmailOnlyValues>({
    resolver: zodResolver(emailOnlySchema),
    defaultValues: { email: "" },
  });

  const { reset } = form;

  useLayoutEffect(() => {
    return () => {
      reset();
      setError(null);
    };
  }, [reset]);

  async function onSubmit({ email }: EmailOnlyValues) {
    setError(null);

    const errorMessage = await sendResetLink(email);

    if (errorMessage) {
      setError(errorMessage);
      return;
    }
    onSent(email);
  }

  return (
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
              {secondsLeft > 0
                ? `Send again in - ${secondsLeft}s`
                : "Send reset link"}
            </ActionButton>

            <FormError message={error} />
          </FieldGroup>
        </form>
      </CardContent>
    </>
  );
}

function CheckEmailStep({
  email,
  secondsLeft,
  sendResetLink,
  onUseDifferentEmail,
}: {
  email: string;
  secondsLeft: number;
  sendResetLink: SendResetLink;
  onUseDifferentEmail: () => void;
}) {
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  async function onSendAgain() {
    setError(null);
    setSending(true);

    const errorMessage = await sendResetLink(email);

    setSending(false);

    if (errorMessage) {
      setError(errorMessage);
      return;
    }

    toast.success("New link sent. Check your inbox.");
  }

  return (
    <>
      <CardHeader>
        <CardTitle>Check your email</CardTitle>
        <CardDescription>
          If an account exists for{" "}
          <span className="font-medium text-foreground">{email}</span>,
          we&apos;ve sent a link to reset your password. It expires in 1 hour.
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
          {secondsLeft > 0 ? `Send again in - ${secondsLeft}s` : "Send again"}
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
  );
}
