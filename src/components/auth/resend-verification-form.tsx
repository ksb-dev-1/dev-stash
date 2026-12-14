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
import { emailOnlySchema } from "@/validation/auth-validation";
import type { EmailOnlyValues } from "@/validation/auth-validation";

const RESEND_COOLDOWN_SECONDS = 60;

const LINK_ERRORS: Record<string, string> = {
  TOKEN_EXPIRED: "That verification link has expired. Send yourself a new one.",
  INVALID_TOKEN: "That verification link isn't valid. Send yourself a new one.",
};

export function ResendVerificationForm() {
  const searchParams = useSearchParams();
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
      <EmailForm key={email} defaultEmail={email} />
    </>
  );
}

function EmailForm({ defaultEmail }: { defaultEmail: string }) {
  // React Hook Form 7 isn't compatible with the React Compiler; see
  // sign-up-form.tsx.
  "use no memo";

  const [error, setError] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    if (secondsLeft <= 0) return;

    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1_000);

    return () => clearTimeout(timer);
  }, [secondsLeft]);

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
