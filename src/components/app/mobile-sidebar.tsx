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

export function MobileSidebar({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 48rem)");

    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setOpen(false);
    }

    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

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
