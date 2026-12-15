import { Plus } from "lucide-react";

import { MobileSidebar } from "@/components/dashboard/mobile-sidebar";
import { SidebarNav } from "@/components/dashboard/sidebar";
import { NewItemDialog } from "@/components/items/new-item-dialog";
import { Button } from "@/components/ui/button";

export function Topbar() {
  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b px-4">
      <MobileSidebar>
        <SidebarNav />
      </MobileSidebar>
      <div className="flex w-full items-center justify-between gap-4">
        <span>SearchBar</span>
        <div className="flex items-center gap-2">
          <NewItemDialog />

          <Button size="sm" variant="secondary">
            <Plus />
            <span className="sr-only sm:not-sr-only">New Collection</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
