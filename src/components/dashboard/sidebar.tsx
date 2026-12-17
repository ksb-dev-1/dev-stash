import { type ReactNode, Suspense } from "react";

import Link from "next/link";

import { House, type LucideIcon, Star } from "lucide-react";

import { getItemCounts } from "@/data/items";
import { ITEM_TYPES, type ItemType } from "@/lib/item-types";
import { ROUTES } from "@/lib/navigation-paths";

export function Sidebar() {
  return (
    <aside className="hidden w-65 overflow-y-auto border-r bg-card md:block">
      <SidebarNav />
    </aside>
  );
}

export function SidebarNav() {
  return (
    <div className="flex flex-col p-4 text-sm">
      <div className="pb-4">
        <SidebarLink href={ROUTES.DASHBOARD} icon={House} label="Home" />
        <SidebarLink href={ROUTES.FAVOURITES} icon={Star} label="Favourites" />
      </div>
      <div className="py-4">
        <SidebarHeading>Types</SidebarHeading>
        <div className="mt-2">
          <Suspense fallback={<TypeLinks />}>
            <TypeLinksWithCounts />
          </Suspense>
        </div>
      </div>
      <div className="py-4">
        <SidebarHeading>Collections</SidebarHeading>
        <div className="mt-3">Content</div>
      </div>
    </div>
  );
}

async function TypeLinksWithCounts() {
  const counts = await getItemCounts();
  return <TypeLinks counts={counts} />;
}

function TypeLinks({ counts }: { counts?: Record<ItemType, number> }) {
  return ITEM_TYPES.map(({ type, label, slug, icon, color }) => (
    <SidebarLink
      key={type}
      href={`${ROUTES.ITEMS}/${slug}`}
      icon={icon}
      iconClassName={color}
      label={label}
      count={counts?.[type]}
    />
  ));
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
