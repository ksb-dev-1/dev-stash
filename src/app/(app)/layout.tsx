import type { ReactNode } from "react";

import Link from "next/link";

import {
  Code,
  FileIcon,
  House,
  ImageIcon,
  LinkIcon,
  Menu,
  Plus,
  Sparkles,
  Star,
  StickyNote,
  Terminal,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ROUTES } from "@/lib/navigation-paths";

export default function AppLayout({ children }: { children: ReactNode }) {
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

const types = [
  {
    type: "snippet",
    label: "Snippets",
    icon: Code,
    color: "text-blue-500",
    count: 24,
  },
  {
    type: "prompt",
    label: "Prompts",
    icon: Sparkles,
    color: "text-purple-500",
    count: 18,
  },
  {
    type: "command",
    label: "Commands",
    icon: Terminal,
    color: "text-orange-500",
    count: 15,
  },
  {
    type: "note",
    label: "Notes",
    icon: StickyNote,
    color: "text-yellow-500",
    count: 12,
  },
  {
    type: "file",
    label: "Files",
    icon: FileIcon,
    color: "text-gray-500",
    count: 5,
  },
  {
    type: "image",
    label: "Images",
    icon: ImageIcon,
    color: "text-pink-500",
    count: 3,
  },
  {
    type: "link",
    label: "Links",
    icon: LinkIcon,
    color: "text-emerald-500",
    count: 8,
  },
];

function SidebarContent() {
  return (
    <div className="flex flex-col divide-y p-4 text-sm">
      <div className="py-4 first:pt-0">
        <div className="-mx-2 space-y-1">
          <Link
            href={ROUTES.DASHBOARD}
            className="flex items-center gap-2 hover:bg-muted p-2 rounded-md"
          >
            <House size={16} />
            <span>Home</span>
          </Link>
          <Link
            href={ROUTES.FAVOURITES}
            className="flex items-center gap-2 hover:bg-muted p-2 rounded-md"
          >
            <Star size={16} />
            <span>Favourites</span>
          </Link>
        </div>
      </div>
      <div className="py-4">
        <p className="text-xs tracking-widest font-semibold text-muted-foreground uppercase">
          Types
        </p>
        <div className="-mx-2 mt-2 space-y-1">
          {types.map(({ type, label, icon: Icon, color, count }) => (
            <Link
              href={`/items/${type}s`}
              key={type}
              className="flex items-center justify-between hover:bg-muted p-2 rounded-md"
            >
              <div className="flex items-center gap-2">
                <Icon className={color} size={16} />
                <span>{label}</span>
              </div>
              <span className="text-muted-foreground">{count}</span>
            </Link>
          ))}
        </div>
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
          <Button size="sm" variant="secondary">
            <Plus />
            <span className="sr-only sm:not-sr-only">New Collection</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
