import type { ReactElement } from "react";

import { render } from "react-email";
import { Resend } from "resend";

import ResetPasswordEmail from "@/emails/components/reset-password";
import VerifyEmail from "@/emails/components/verify-email";
import { requireEnv } from "@/lib/env";

const resend = new Resend(requireEnv("AUTH_RESEND_KEY"));
const from = requireEnv("EMAIL_FROM");

type Recipient = {
  to: string;
  name: string;
  url: string;
};

async function sendEmail(to: string, subject: string, email: ReactElement) {
  // Send both an HTML and a plain-text version: some clients only show text,
  // and spam filters trust multipart emails more than HTML-only ones.
  const [html, text] = await Promise.all([
    render(email),
    render(email, { plainText: true }),
  ]);

  // Resend returns errors instead of throwing, so turn them into exceptions
  // that show up in the server logs.
  const { error } = await resend.emails.send({ from, to, subject, html, text });

  if (error) {
    throw new Error(`Failed to send "${subject}" email: ${error.message}`);
  }
}

export function sendVerificationEmail({ to, name, url }: Recipient) {
  return sendEmail(
    to,
    "Verify your email address",
    <VerifyEmail name={name} url={url} />,
  );
}

export function sendResetPasswordEmail({ to, name, url }: Recipient) {
  return sendEmail(
    to,
    "Reset your password",
    <ResetPasswordEmail name={name} url={url} />,
  );
}
