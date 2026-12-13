import * as z from "zod";

// These schemas check the forms in the browser, so users see mistakes as they
// type instead of after a round trip. Better Auth still checks on the server
// (email format, password length 8–128), and those checks are what really
// protect the app: anyone can skip the browser and call the API directly.

// ========================================
// Shared fields
// ========================================
export const emailSchema = z
  .string()
  .trim()
  .min(1, { error: "Email is required" })
  .pipe(z.email({ error: "Please enter a valid email" }));

// The policy for NEW passwords (sign-up and reset). The special-character
// rule exists only here: Better Auth doesn't enforce it on the server.
export const passwordSchema = z
  .string()
  .min(1, { error: "Password is required" })
  .min(8, { error: "Password must be at least 8 characters" })
  .max(128, { error: "Password must be at most 128 characters" })
  .regex(/[^A-Za-z0-9]/, {
    error: "Password must contain at least one special character",
  });

export const confirmPasswordSchema = z
  .string()
  .min(1, { error: "Please confirm your password" });

// ========================================
// Sign up
// ========================================
export const signUpSchema = z
  .object({
    name: z.string().trim().min(1, { error: "Name is required" }),
    email: emailSchema,
    password: passwordSchema,
    passwordConfirmation: confirmPasswordSchema,
  })
  .refine((data) => data.password === data.passwordConfirmation, {
    error: "Passwords do not match",
    path: ["passwordConfirmation"],
  });

export type SignUpValues = z.infer<typeof signUpSchema>;

// ========================================
// Sign in
// ========================================
// Only "is it filled in?": an existing password may predate the current
// policy, and the server is what decides whether it's right.
export const signInSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, { error: "Password is required" }),
  rememberMe: z.boolean().optional(),
});

export type SignInValues = z.infer<typeof signInSchema>;

// ========================================
// Resend verification email / forgot password
// ========================================
export const emailOnlySchema = z.object({
  email: emailSchema,
});

export type EmailOnlyValues = z.infer<typeof emailOnlySchema>;

// ========================================
// Reset password
// ========================================
export const resetPasswordSchema = z
  .object({
    newPassword: passwordSchema,
    passwordConfirmation: confirmPasswordSchema,
  })
  .refine((data) => data.newPassword === data.passwordConfirmation, {
    error: "Passwords do not match",
    path: ["passwordConfirmation"],
  });

export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;
