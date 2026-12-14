import { Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { getCurrentUser } from "@/lib/session";

export default function ItemsPage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  return (
    <Suspense fallback={<ItemsHeaderSkeleton />}>
      <ItemsHeader params={params} />
    </Suspense>
  );
}

async function ItemsHeader({ params }: { params: Promise<{ type: string }> }) {
  await getCurrentUser();

  const { type } = await params;

  return (
    <div>
      <h1 className="text-2xl font-bold">{type}</h1>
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
