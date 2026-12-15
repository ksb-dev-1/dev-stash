import { Suspense } from "react";

import { notFound } from "next/navigation";

import { ItemCard } from "@/components/items/item-card";
import { Skeleton } from "@/components/ui/skeleton";
import { getItemsByType } from "@/data/items";
import { getItemTypeBySlug } from "@/lib/item-types";
import { getCurrentUser } from "@/lib/session";

export default function ItemsPage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  return (
    <Suspense fallback={<ItemsSkeleton />}>
      <ItemsContent params={params} />
    </Suspense>
  );
}

async function ItemsContent({ params }: { params: Promise<{ type: string }> }) {
  await getCurrentUser();

  const { type: slug } = await params;
  const typeInfo = getItemTypeBySlug(slug);

  if (!typeInfo) notFound();

  const items = await getItemsByType(typeInfo.type);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">{typeInfo.label}</h1>
        <p className="text-muted-foreground">
          {items.length} {items.length === 1 ? "item" : "items"}
        </p>
      </div>

      {items.length === 0 ? (
        <div className="rounded-lg border border-dashed p-10 text-center">
          <p className="font-medium">No {typeInfo.slug} yet</p>
          <p className="text-sm text-muted-foreground">
            Click &quot;New Item&quot; to create your first one.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

function ItemsSkeleton() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <Skeleton className="h-8 w-40" />
        <Skeleton className="mt-2 h-5 w-24" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => (
          <Skeleton key={i} className="h-40" />
        ))}
      </div>
    </div>
  );
}
