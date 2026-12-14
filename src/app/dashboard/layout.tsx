import { Menu, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function DashboardLayout({
  children,
}: LayoutProps<"/dashboard">) {
  return (
    <div className="flex h-[calc(100svh-var(--navbar-height))]">
      <DashboardSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardTopbar />
        <main className="flex-1 overflow-y-auto p-4">{children}</main>
      </div>
    </div>
  );
}

// text-sm here so the desktop sidebar and the mobile Sheet (which sets
// text-sm itself) use the same size. `divide-y` draws a line between the
// sections, never after the last one, and each section gets the same py-4.
function SidebarContent() {
  return (
    <div className="flex flex-col divide-y p-4 text-sm">
      <div className="flex flex-col gap-1 py-4 first:pt-0">
        <p>Home</p>
        <p>Favourites</p>
      </div>
      <div className="py-4">
        <p className="text-xs tracking-widest font-semibold text-muted-foreground uppercase">
          Types
        </p>
        <div className="mt-3">Content</div>
      </div>
      <div className="py-4">
        <p className="text-xs tracking-widest font-semibold text-muted-foreground uppercase">
          Collections
        </p>
        <div className="mt-3">Content</div>
      </div>
    </div>
  );
}

function DashboardSidebar() {
  return (
    <aside className="hidden w-65 overflow-y-auto border-r md:block bg-card">
      <SidebarContent />
    </aside>
  );
}

function DashboardTopbar() {
  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b px-4">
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
          <SidebarContent />
        </SheetContent>
      </Sheet>
      <div className="w-full flex items-center justify-between gap-4">
        <span>SearchBar</span>
        {/* On phones only the + icon shows. `sr-only sm:not-sr-only` hides
            the words visually below sm but screen readers still read them. */}
        <div className="flex items-center gap-2">
          <Button size="sm">
            <Plus />
            <span className="sr-only sm:not-sr-only">New Item</span>
          </Button>
          <Button size="sm" variant="outline">
            <Plus />
            <span className="sr-only sm:not-sr-only">New Collection</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
