import type { ReactNode } from "react";

import Link from "next/link";

import { House, type LucideIcon, Star } from "lucide-react";

import { ITEM_TYPES, type ItemType } from "@/lib/item-types";
import { ROUTES } from "@/lib/navigation-paths";

// Fake counts until items come from the database.
const MOCK_COUNTS: Record<ItemType, number> = {
  snippet: 24,
  prompt: 18,
  command: 15,
  note: 12,
  file: 5,
  image: 3,
  link: 8,
};

// The desktop sidebar. On phones it's hidden, and the same SidebarNav shows
// in the menu that MobileSidebar opens instead.
export function Sidebar() {
  return (
    <aside className="hidden w-65 overflow-y-auto border-r bg-card md:block">
      <SidebarNav />
    </aside>
  );
}

export function SidebarNav() {
  return (
    <div className="flex flex-col divide-y p-4 text-sm">
      <div className="py-4 first:pt-0">
        <div className="-mx-2 space-y-1">
          <SidebarLink href={ROUTES.DASHBOARD} icon={House} label="Home" />
          <SidebarLink
            href={ROUTES.FAVOURITES}
            icon={Star}
            label="Favourites"
          />
        </div>
      </div>
      <div className="py-4">
        <SidebarHeading>Types</SidebarHeading>
        <div className="-mx-2 mt-2 space-y-1">
          {ITEM_TYPES.map(({ type, label, slug, icon, color }) => (
            <SidebarLink
              key={type}
              href={`${ROUTES.ITEMS}/${slug}`}
              icon={icon}
              iconClassName={color}
              label={label}
              count={MOCK_COUNTS[type]}
            />
          ))}
        </div>
      </div>
      <div className="py-4">
        <SidebarHeading>Collections</SidebarHeading>
        <div className="mt-3">Content</div>
      </div>
    </div>
  );
}

function SidebarHeading({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
      {children}
    </p>
  );
}

type SidebarLinkProps = {
  href: string;
  icon: LucideIcon;
  iconClassName?: string;
  label: string;
  count?: number;
};

function SidebarLink({
  href,
  icon: Icon,
  iconClassName,
  label,
  count,
}: SidebarLinkProps) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between rounded-md p-2 hover:bg-muted"
    >
      <span className="flex items-center gap-2">
        <Icon className={iconClassName} size={16} />
        <span>{label}</span>
      </span>
      {count !== undefined && (
        <span className="text-muted-foreground">{count}</span>
      )}
    </Link>
  );
}
