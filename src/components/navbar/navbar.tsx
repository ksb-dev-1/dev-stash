"use client";

import Link from "next/link";

import { ModeToggle } from "@/components/navbar/mode-toggle";
import { UserMenu } from "@/components/navbar/user-menu";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { authClient } from "@/lib/auth-client";
import { ROUTES } from "@/lib/navigation-paths";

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
    <header className="h-(--navbar-height) border-b w-full">
      <nav className="h-full mx-auto flex items-center justify-between px-4">
        <Link href={ROUTES.HOME} className="font-bold text-xl">
          DevStash
        </Link>
        <div className="flex items-center gap-3">
          <ModeToggle />
          {account}
        </div>
      </nav>
    </header>
  );
}
