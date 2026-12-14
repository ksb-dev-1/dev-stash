"use client";

import { type MouseEvent, type ReactNode, useEffect, useState } from "react";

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
  const [open, setOpen] = useState(false);

  // Close the menu if the screen grows to md or wider (rotating a tablet,
  // resizing the window). The desktop sidebar shows there instead. 48rem is
  // Tailwind's md breakpoint, the same one the md:hidden classes use.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 48rem)");

    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setOpen(false);
    }

    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  // Close the menu after a link is tapped. The links come from the server, so
  // they can't have their own onClick. Instead, this listens for any click
  // inside the menu and closes it when the click was on (or in) a link.
  function closeOnLinkClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target instanceof Element && event.target.closest("a")) {
      setOpen(false);
    }
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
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
        <div onClick={closeOnLinkClick}>{children}</div>
      </SheetContent>
    </Sheet>
  );
}
