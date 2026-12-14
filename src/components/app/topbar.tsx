import { Plus } from "lucide-react";

import { MobileSidebar } from "@/components/app/mobile-sidebar";
import { SidebarNav } from "@/components/app/sidebar";
import { Button } from "@/components/ui/button";

export function Topbar() {
  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b px-4">
      <MobileSidebar>
        <SidebarNav />
      </MobileSidebar>
      <div className="flex w-full items-center justify-between gap-4">
        <span>SearchBar</span>
        {/* On phones only the + icon shows. `sr-only sm:not-sr-only` hides
            the words visually below sm but screen readers still read them. */}
        <div className="flex items-center gap-2">
          <Button size="sm">
            <Plus />
            <span className="sr-only sm:not-sr-only">New Item</span>
          </Button>
          <Button size="sm" variant="secondary">
            <Plus />
            <span className="sr-only sm:not-sr-only">New Collection</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
