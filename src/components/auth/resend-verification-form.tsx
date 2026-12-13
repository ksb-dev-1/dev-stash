"use client";

import { useEffect, useLayoutEffect, useState } from "react";

import { useSearchParams } from "next/navigation";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { ActionButton } from "@/components/action-button";
import { FormError } from "@/components/form-error";
import {
  Field,
  FieldDescription,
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

// Better Auth sends people back here with ?error=... when a verification link
// fails.
const LINK_ERRORS: Record<string, string> = {
  TOKEN_EXPIRED: "That verification link has expired. Send yourself a new one.",
  INVALID_TOKEN: "That verification link isn't valid. Send yourself a new one.",
};

export function ResendVerificationForm() {
  const searchParams = useSearchParams();
  // A GitHub/Google user with an unverified email arrives signed in, without
  // ?email=, so fall back to the session's email.
  const { data: session } = authClient.useSession();
  const email = searchParams.get("email") ?? session?.user.email ?? "";
  const linkError = searchParams.get("error");

  return (
    <>
      {linkError && (
        <FormError
          className="mb-4"
          message={
            LINK_ERRORS[linkError] ??
            "That verification link didn't work. Send yourself a new one."
          }
        />
      )}
      {/* A form's starting values are read once, so re-create the form when
          the email arrives from the session. */}
      <EmailForm key={email} defaultEmail={email} />
    </>
  );
}

function EmailForm({ defaultEmail }: { defaultEmail: string }) {
  // React Hook Form 7 isn't compatible with the React Compiler; see
  // sign-up-form.tsx.
  "use no memo";

  const [error, setError] = useState<string | null>(null);
  // Seconds until another link can be sent. 0 means the button is ready.
  const [secondsLeft, setSecondsLeft] = useState(0);

  // Count down by one every second until 0. Each tick schedules the next;
  // the cleanup cancels a pending tick if the user leaves the page.
  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1_000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  // Clear an old error message when the page is hidden (see sign-in-form.tsx).
  // The countdown is kept on purpose, so leaving and coming back can't skip it.
  useLayoutEffect(() => {
    return () => setError(null);
  }, []);

  const form = useForm<EmailOnlyValues>({
    resolver: zodResolver(emailOnlySchema),
    defaultValues: { email: defaultEmail },
  });

  async function onSubmit({ email }: EmailOnlyValues) {
    setError(null);

    const { error } = await authClient.sendVerificationEmail({
      email,
      callbackURL: ROUTES.VERIFY_EMAIL,
    });

    if (error) {
      setError(getAuthErrorMessage(error));
      return;
    }

    toast.success("New link sent. Check your inbox.");
    // Allow another send after a short wait, so the button can't spam the inbox.
    setSecondsLeft(RESEND_COOLDOWN_SECONDS);
  }

  return (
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
                autoComplete="email"
              />
              {fieldState.invalid ? (
                <FieldError errors={[fieldState.error]} />
              ) : (
                <FieldDescription>
                  Didn&apos;t get it? Check your spam folder, or send a new
                  link.
                </FieldDescription>
              )}
            </Field>
          )}
        />

        <FormError message={error} />

        <ActionButton
          loading={form.formState.isSubmitting}
          disabled={secondsLeft > 0}
        >
          {secondsLeft > 0
            ? `Send again in - ${secondsLeft}s`
            : "Send a new link"}
        </ActionButton>
      </FieldGroup>
    </form>
  );
}
