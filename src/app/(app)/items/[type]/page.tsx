import { Suspense } from "react";

import { notFound } from "next/navigation";

import { ItemList } from "@/components/items/item-list";
import { type ItemView, ViewToggle } from "@/components/items/view-toggle";
import { Skeleton } from "@/components/ui/skeleton";
import { getItemsByType } from "@/data/items";
import { getItemTypeBySlug } from "@/lib/item-types";
import { getCurrentUser } from "@/lib/session";

type ItemsPageProps = {
  params: Promise<{ type: string }>;
  searchParams: Promise<{ view?: string }>;
};

export default function ItemsPage({ params, searchParams }: ItemsPageProps) {
  return (
    <Suspense fallback={<ItemsSkeleton />}>
      <ItemsContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function ItemsContent({ params, searchParams }: ItemsPageProps) {
  await getCurrentUser();

  const { type: slug } = await params;
  const typeInfo = getItemTypeBySlug(slug);

  if (!typeInfo) notFound();

  const { view: viewParam } = await searchParams;
  const view: ItemView = viewParam === "list" ? "list" : "grid";

  const items = await getItemsByType(typeInfo.type);

  return (
    <div className="mt-4 flex flex-col gap-10">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold">{typeInfo.label}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {items.length} {items.length === 1 ? "item" : "items"}
          </p>
        </div>
        <ViewToggle current={view} />
      </div>

      <ItemList
        items={items}
        emptyText={`No ${typeInfo.slug} yet`}
        view={view}
      />
    </div>
  );
}

function ItemsSkeleton() {
  return (
    <div className="mt-4 flex flex-col gap-10">
      <div>
        <Skeleton className="h-7 w-32" />
        <Skeleton className="mt-1 h-5 w-16" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 2 }, (_, i) => (
          <Skeleton key={i} className="h-40" />
        ))}
      </div>
    </div>
  );
}
