"use client";

import { Suspense, useLayoutEffect, useState, useTransition } from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { ActionButton } from "@/components/action-button";
import { OAuthErrorAlert } from "@/components/auth/oauth-error-alert";
import { PasswordField } from "@/components/auth/password-field";
import { SocialSignInButtons } from "@/components/auth/social-sign-in-buttons";
import { FormError } from "@/components/form-error";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { getAuthErrorMessage } from "@/lib/auth-errors";
import { ROUTES } from "@/lib/navigation-paths";
import { signInSchema } from "@/validation/auth-validation";
import type { SignInValues } from "@/validation/auth-validation";

export function SignInForm() {
  // React Hook Form 7 isn't compatible with the React Compiler; see
  // sign-up-form.tsx.
  "use no memo";

  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [socialError, setSocialError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [redirecting, setRedirecting] = useState(false);

  const form = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  async function onSubmit({ email, password, rememberMe }: SignInValues) {
    setError(null);

    const { error } = await authClient.signIn.email({
      email,
      password,
      rememberMe,
      callbackURL: ROUTES.DASHBOARD,
    });

    if (error) {
      // Right password, but the email isn't verified yet. Send a fresh link
      // that comes back to /verify-email, where an expired link is explained.
      if (error.code === "EMAIL_NOT_VERIFIED") {
        const { error: sendError } = await authClient.sendVerificationEmail({
          email,
          callbackURL: ROUTES.VERIFY_EMAIL,
        });

        toast.warning(
          sendError
            ? "Please verify your email first."
            : getAuthErrorMessage(error),
        );
        startTransition(() => {
          router.push(
            `${ROUTES.VERIFY_EMAIL}?email=${encodeURIComponent(email)}`,
          );
        });
        return;
      }

      setError(getAuthErrorMessage(error));
      return;
    }
    setRedirecting(true);
  }

  const { reset } = form;

  useLayoutEffect(() => {
    return () => {
      reset();
      setError(null);
      setSocialError(null);
    };
  }, [reset]);

  const loading = form.formState.isSubmitting || isPending || redirecting;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Welcome back</CardTitle>
        <CardDescription>Sign in to your account to continue.</CardDescription>
      </CardHeader>

      <CardContent className="gap-6">
        <Suspense fallback={null}>
          <OAuthErrorAlert />
        </Suspense>

        <FormError message={socialError} />

        <SocialSignInButtons onError={setSocialError} />

        <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
          or continue with email
        </FieldSeparator>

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
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <PasswordField
                  field={field}
                  fieldState={fieldState}
                  label="Password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  labelAction={
                    <Link
                      href={ROUTES.FORGOT_PASSWORD}
                      className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                    >
                      Forgot password?
                    </Link>
                  }
                />
              )}
            />
            <Controller
              name="rememberMe"
              control={form.control}
              render={({ field }) => (
                <label className="flex w-fit cursor-pointer items-center gap-2 text-sm">
                  <Checkbox
                    name={field.name}
                    checked={field.value ?? false}
                    onCheckedChange={(checked) => field.onChange(checked)}
                    onBlur={field.onBlur}
                    inputRef={field.ref}
                  />
                  Remember me
                </label>
              )}
            />

            <ActionButton loading={loading} className="w-full">
              Sign in
            </ActionButton>

            <FormError message={error} />
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter className="justify-center">
        <p className="text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link href={ROUTES.SIGN_UP} className="underline underline-offset-4">
            Sign up
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
