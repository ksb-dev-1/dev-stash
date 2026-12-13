"use client";

import { useEffect } from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { CircleCheckIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ROUTES } from "@/lib/navigation-paths";

// How long the success message stays before moving on to the dashboard.
const REDIRECT_DELAY_MS = 2_000;

// Shown on /verify-email once the user's email is verified: after clicking
// the link in the email, Better Auth verifies it, signs them in and sends
// them back here.
export function EmailVerified() {
  const router = useRouter();

  useEffect(() => {
    // replace(), not push(): the Back button shouldn't return to this page.
    const timer = setTimeout(
      () => router.replace(ROUTES.DASHBOARD),
      REDIRECT_DELAY_MS,
    );
    // If the user clicks the button first (or leaves), cancel the timer.
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <Card>
      <CardHeader className="items-center text-center">
        <CircleCheckIcon
          aria-hidden="true"
          className="mx-auto mb-2 size-10 text-green-600"
        />
        <CardTitle>Email verified</CardTitle>
        <CardDescription role="status">
          Your email has been verified successfully. Taking you to your
          dashboard…
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button
          className="w-full"
          nativeButton={false}
          render={<Link href={ROUTES.DASHBOARD} replace />}
        >
          Go to dashboard now
        </Button>
      </CardContent>
    </Card>
  );
}
