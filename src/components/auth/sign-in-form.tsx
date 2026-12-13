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
import { signInSchema } from "@/validation/auth/auth-validation";
import type { SignInValues } from "@/validation/auth/auth-validation";

// ========================================
// Sign-in form component
// ========================================
export function SignInForm() {
  // React Hook Form 7 isn't compatible with the React Compiler; see
  // sign-up-form.tsx.
  "use no memo";

  const router = useRouter();
  // Two separate errors, each shown next to what caused it:
  // - error: the email/password form, shown below the Sign in button
  // - socialError: starting Google/GitHub sign-in, shown above those buttons
  const [error, setError] = useState<string | null>(null);
  const [socialError, setSocialError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  // True once sign-in succeeded and the browser is on its way to the
  // dashboard, so the button can't be clicked again in the meantime.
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
      // false: the session cookie is deleted when the browser closes.
      // true: the user stays signed in for 7 days (extended while active).
      rememberMe,
      // Two uses:
      // 1. On success, Better Auth sends the browser here (a full page load).
      // 2. If the email isn't verified, Better Auth emails a fresh link
      //    (sendOnSignIn) and this is where that link lands once clicked.
      callbackURL: ROUTES.DASHBOARD,
    });

    if (error) {
      // Not verified yet: a new link is already on its way (sendOnSignIn), so
      // send them to the page that says "check your email" and can resend.
      if (error.code === "EMAIL_NOT_VERIFIED") {
        toast.warning(getAuthErrorMessage(error));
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

    // Success: Better Auth is already navigating to callbackURL.
    setRedirecting(true);
  }

  // Next keeps a page you leave mounted but hidden (cacheComponents), so the
  // form would still be filled in when you come back. This cleanup runs the
  // moment the page is hidden: clear the password and any old error message.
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
        {/* Error from a failed Google/GitHub sign-in (?error= in the URL).
            Reading the URL needs <Suspense>. */}
        <Suspense fallback={null}>
          <OAuthErrorAlert />
        </Suspense>

        {/* Error from starting a Google/GitHub sign-in */}
        <FormError message={socialError} />

        <SocialSignInButtons onError={setSocialError} />

        <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
          or continue with email
        </FieldSeparator>

        <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
          <FieldGroup>
            {/* Email */}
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

            {/* Password */}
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

            {/* Remember me */}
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

            {/* Error from the email form, e.g. "Wrong email or password." */}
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
