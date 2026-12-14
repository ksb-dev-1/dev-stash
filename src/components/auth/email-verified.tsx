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

const REDIRECT_DELAY_MS = 2_000;

export function EmailVerified() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(
      () => router.replace(ROUTES.DASHBOARD),
      REDIRECT_DELAY_MS,
    );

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
