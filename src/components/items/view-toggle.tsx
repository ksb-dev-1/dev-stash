import Link from "next/link";

import { LayoutGrid, List } from "lucide-react";

import { cn } from "@/lib/utils";

export type ItemView = "grid" | "list";

const VIEWS = [
  { view: "list", label: "List view", icon: List },
  { view: "grid", label: "Grid view", icon: LayoutGrid },
] as const;

export function ViewToggle({ current }: { current: ItemView }) {
  return (
    <div className="flex rounded-lg border p-0.5">
      {VIEWS.map(({ view, label, icon: Icon }) => (
        <Link
          key={view}
          href={`?view=${view}`}
          scroll={false}
          aria-label={label}
          aria-current={current === view ? "true" : undefined}
          className={cn(
            "flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground",
            current === view && "bg-muted text-foreground",
          )}
        >
          <Icon size={16} />
        </Link>
      ))}
    </div>
  );
}
