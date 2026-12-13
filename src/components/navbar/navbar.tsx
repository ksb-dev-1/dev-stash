"use client";

import Link from "next/link";

import { ModeToggle } from "@/components/navbar/mode-toggle";
import { UserMenu } from "@/components/navbar/user-menu";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { authClient } from "@/lib/auth-client";
import { ROUTES } from "@/lib/navigation-paths";

// Shown on every page (from the root layout).
//
// useSession() does two jobs here:
// 1. Decides what to show: the user menu, or a "Sign in" button.
// 2. Keeps active users signed in. With deferSessionRefresh (auth.ts), only a
//    browser using useSession() extends the session, so the navbar being on
//    every page is what stops active users being signed out after 7 days.
export function Navbar() {
  const { data: session, isPending } = authClient.useSession();

  let account;
  if (isPending) {
    account = <Skeleton className="size-8 rounded-full" />;
  } else if (session) {
    account = (
      <UserMenu
        name={session.user.name}
        email={session.user.email}
        image={session.user.image}
      />
    );
  } else {
    account = (
      <Button
        size="sm"
        nativeButton={false}
        render={<Link href={ROUTES.SIGN_IN} />}
      >
        Sign in
      </Button>
    );
  }

  return (
    <header className="border-b">
      <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link href={ROUTES.HOME} className="font-semibold">
          BetterAuth
        </Link>
        <div className="flex items-center gap-3">
          <ModeToggle />
          {account}
        </div>
      </nav>
    </header>
  );
}
