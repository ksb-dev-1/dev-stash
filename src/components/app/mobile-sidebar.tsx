"use client";

import type { ReactNode } from "react";

import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

// The menu button and slide-in sidebar for phones. `children` is the sidebar
// content (SidebarNav), which is rendered on the server and passed in.
export function MobileSidebar({ children }: { children: ReactNode }) {
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button
            size="icon"
            variant="ghost"
            className="md:hidden"
            aria-label="Open menu"
          >
            <Menu />
          </Button>
        }
      />
      <SheetContent side="left" className="gap-0 data-[side=left]:w-65">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        {children}
      </SheetContent>
    </Sheet>
  );
}
