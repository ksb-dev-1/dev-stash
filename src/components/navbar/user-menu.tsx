"use client";

import { useRouter } from "next/navigation";

import { LayoutDashboardIcon, LogOutIcon } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Spinner } from "@/components/ui/spinner";
import { useSignOut } from "@/hooks/use-sign-out";
import { ROUTES } from "@/lib/navigation-paths";

type UserMenuProps = {
  name: string;
  email: string;
  image?: string | null;
};

// The avatar in the navbar. Clicking it opens a menu with the user's name and
// email, a link to the dashboard, and Sign out.
export function UserMenu({ name, email, image }: UserMenuProps) {
  const router = useRouter();
  const { signOut, signingOut } = useSignOut();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Open user menu"
        className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <Avatar>
          {image && <AvatarImage src={image} alt="" />}
          {/* Shown while the picture loads, or if there isn't one */}
          <AvatarFallback>{name.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex flex-col gap-0.5">
            <span className="truncate text-sm text-foreground">{name}</span>
            <span className="truncate font-normal">{email}</span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem onClick={() => router.push(ROUTES.DASHBOARD)}>
          <LayoutDashboardIcon />
          Dashboard
        </DropdownMenuItem>

        <DropdownMenuItem disabled={signingOut} onClick={signOut}>
          {signingOut ? <Spinner /> : <LogOutIcon />}
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
