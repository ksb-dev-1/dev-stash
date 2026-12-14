import { Suspense } from "react";

import { notFound } from "next/navigation";

import { Skeleton } from "@/components/ui/skeleton";
import { ITEM_TYPES, getItemTypeBySlug } from "@/lib/item-types";

type Params = PageProps<"/items/[type]">["params"];

export function generateStaticParams() {
  return ITEM_TYPES.map(({ slug }) => ({ type: slug }));
}

export default function ItemsPage({ params }: PageProps<"/items/[type]">) {
  return (
    <Suspense fallback={<ItemsHeaderSkeleton />}>
      <ItemsHeader params={params} />
    </Suspense>
  );
}

async function ItemsHeader({ params }: { params: Params }) {
  const { type } = await params;
  const itemType = getItemTypeBySlug(type);

  if (!itemType) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold">{itemType.label}</h1>
      <p className="mt-1 text-muted-foreground">
        Your {itemType.label.toLowerCase()} will show up here.
      </p>
    </div>
  );
}

function ItemsHeaderSkeleton() {
  return (
    <div>
      <Skeleton className="h-8 w-40" />
      <Skeleton className="mt-2 h-5 w-64" />
    </div>
  );
}
