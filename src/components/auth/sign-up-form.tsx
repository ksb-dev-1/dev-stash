"use client";

import { useLayoutEffect, useState, useTransition } from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { ActionButton } from "@/components/action-button";
import { PasswordField } from "@/components/auth/password-field";
import { FormError } from "@/components/form-error";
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
import { signUpSchema } from "@/validation/auth/auth-validation";
import type { SignUpValues } from "@/validation/auth/auth-validation";

// ========================================
// Sign-up form component
// ========================================
export function SignUpForm() {
  // React Hook Form 7 isn't compatible with the React Compiler (support
  // arrives in v8, still in beta). Its docs say to opt such components out,
  // otherwise the compiler can cache stale form state (e.g. isSubmitting).
  "use no memo";

  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const form = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      passwordConfirmation: "",
    },
  });

  // Next keeps a page you leave mounted but hidden (cacheComponents), so the
  // form would still be filled in when you come back. This cleanup runs the
  // moment the page is hidden: clear the fields and any old error message.
  const { reset } = form;
  useLayoutEffect(() => {
    return () => {
      reset();
      setError(null);
    };
  }, [reset]);

  // Runs only when every field passes the zod schema. `email` and `name`
  // arrive already trimmed, because the resolver returns zod's parsed output.
  async function onSubmit({ name, email, password }: SignUpValues) {
    setError(null);

    const { error } = await authClient.signUp.email({
      name,
      email,
      password,
      // Where the link in the verification email sends the user. That page
      // handles success (signed in, so on to the dashboard) and expired links.
      callbackURL: ROUTES.VERIFY_EMAIL,
    });

    if (error) {
      setError(getAuthErrorMessage(error));
      return;
    }

    // No session yet: the user must click the link in the email first. Better
    // Auth answers the same way when the email already has an account, so this
    // form can't be used to find out who has signed up.
    toast.success("Account created. Check your email to verify it.");

    // Keeps the button's spinner on until the next page has loaded.
    startTransition(() => {
      router.push(`${ROUTES.VERIFY_EMAIL}?email=${encodeURIComponent(email)}`);
    });
  }

  const loading = form.formState.isSubmitting || isPending;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>Enter your details to get started.</CardDescription>
      </CardHeader>

      <CardContent>
        {/* Error from the server (rate limit, network, ...) */}
        <FormError message={error} className="mb-4" />

        <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
          <FieldGroup>
            {/* Name */}
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    placeholder="John Doe"
                    autoComplete="name"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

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
                  placeholder="Create a password"
                  autoComplete="new-password"
                />
              )}
            />

            {/* Confirm password */}
            <Controller
              name="passwordConfirmation"
              control={form.control}
              render={({ field, fieldState }) => (
                <PasswordField
                  field={field}
                  fieldState={fieldState}
                  label="Confirm password"
                  placeholder="Re-enter your password"
                  autoComplete="new-password"
                />
              )}
            />

            <ActionButton loading={loading} className="w-full">
              Create account
            </ActionButton>
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter className="justify-center">
        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href={ROUTES.SIGN_IN} className="underline underline-offset-4">
            Sign in
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
