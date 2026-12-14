import { Suspense } from "react";

import { notFound } from "next/navigation";

import { Skeleton } from "@/components/ui/skeleton";
import { itemType } from "@/db/schema";

const slugs: string[] = itemType.enumValues.map((type) => `${type}s`);

type Params = PageProps<"/items/[type]">["params"];

export function generateStaticParams() {
  return slugs.map((type) => ({ type }));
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

  if (!slugs.includes(type)) notFound();

  const title = type.charAt(0).toUpperCase() + type.slice(1);

  return (
    <div>
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="mt-1 text-muted-foreground">
        Your {type} will show up here.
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
