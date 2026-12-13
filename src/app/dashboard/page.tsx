import { Suspense } from "react";

import Image from "next/image";

import type { Metadata } from "next";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  return (
    <main className="flex flex-1 items-center justify-center p-6">
      <div className="w-full max-w-sm">
        {/* getCurrentUser() reads the request, so it streams in inside
            <Suspense>. */}
        <Suspense fallback={<LoadingCard />}>
          <UserCard />
        </Suspense>
      </div>
    </main>
  );
}

async function UserCard() {
  // Redirects to /sign-in (no valid session) or /verify-email (unverified),
  // so past this line the user is signed in and verified.
  const user = await getCurrentUser();

  return (
    <Card>
      <CardHeader className="items-center text-center">
        {user.image ? (
          <Image
            src={user.image}
            alt=""
            width={72}
            height={72}
            className="mx-auto mb-2 size-18 rounded-full border object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="mx-auto mb-2 flex size-18 items-center justify-center rounded-full border bg-muted text-2xl font-semibold"
          >
            {user.name.charAt(0).toUpperCase()}
          </div>
        )}
        <CardTitle>{user.name}</CardTitle>
        <CardDescription>{user.email}</CardDescription>
      </CardHeader>
    </Card>
  );
}

function LoadingCard() {
  return (
    <Card>
      <CardContent className="items-center py-6">
        <Spinner className="size-6 text-muted-foreground" />
      </CardContent>
    </Card>
  );
}
