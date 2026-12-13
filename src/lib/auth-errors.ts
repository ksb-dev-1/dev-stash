import type { authClient } from "@/lib/auth-client";

// Better Auth's error codes, as a type only (authClient.$ERROR_CODES doesn't
// exist at runtime). TypeScript flags a misspelled code in the map below.
type AuthErrorCode = keyof typeof authClient.$ERROR_CODES;

// Friendlier wording for the errors users are most likely to see. Anything not
// listed falls back to Better Auth's own message.
const MESSAGES: Partial<Record<AuthErrorCode, string>> = {
  INVALID_EMAIL: "Enter a valid email address.",
  INVALID_EMAIL_OR_PASSWORD: "Wrong email or password.",
  EMAIL_NOT_VERIFIED:
    "Please verify your email first. We've sent you a new link.",
};

export function getAuthErrorMessage(error: {
  code?: string;
  message?: string;
  status: number;
}): string {
  if (error.status === 429) {
    return "Too many attempts. Please wait a moment and try again.";
  }

  return (
    (error.code && MESSAGES[error.code as AuthErrorCode]) ||
    error.message ||
    "Something went wrong. Please try again."
  );
}
