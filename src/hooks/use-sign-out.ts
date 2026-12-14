"use client";

import { useState, useTransition } from "react";

import { useRouter } from "next/navigation";

import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";
import { getAuthErrorMessage } from "@/lib/auth-errors";
import { ROUTES } from "@/lib/navigation-paths";

export function useSignOut() {
  const router = useRouter();
  const [requesting, setRequesting] = useState(false);
  const [isPending, startTransition] = useTransition();

  async function signOut() {
    setRequesting(true);

    const { error } = await authClient.signOut();

    if (error) {
      toast.error(getAuthErrorMessage(error));
      setRequesting(false);
      return;
    }

    toast.success("Signed out.");

    startTransition(() => {
      router.replace(ROUTES.SIGN_IN);
      router.refresh();
    });

    setRequesting(false);
  }

  return { signOut, signingOut: requesting || isPending };
}
