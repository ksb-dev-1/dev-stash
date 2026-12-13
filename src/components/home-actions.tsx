"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { authClient } from "@/lib/auth-client";
import { ROUTES } from "@/lib/navigation-paths";

// The buttons under the home page heading. Checked in the browser with
// useSession(), the same request the navbar already makes, so the rest of the
// home page stays static and loads instantly.
export function HomeActions() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return <Skeleton className="h-9 w-44" />;
  }

  if (session) {
    return (
      <Button nativeButton={false} render={<Link href={ROUTES.DASHBOARD} />}>
        Go to dashboard
      </Button>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button nativeButton={false} render={<Link href={ROUTES.SIGN_IN} />}>
        Sign in
      </Button>
      <Button
        variant="outline"
        nativeButton={false}
        render={<Link href={ROUTES.SIGN_UP} />}
      >
        Create account
      </Button>
    </div>
  );
}
