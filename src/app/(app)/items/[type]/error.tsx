"use client";

import { useParams } from "next/navigation";

import { Button } from "@/components/ui/button";

export default function ItemsError({ retry }: { retry: () => void }) {
  const { type } = useParams<{ type: string }>();

  return (
    <div className="flex flex-col items-center gap-4 py-16 text-center">
      <h2 className="text-xl font-semibold">Failed to fetch {type}</h2>
      <p>Something went wrong while loading this page.</p>
      <Button variant="outline" onClick={() => retry()}>
        Try again
      </Button>
    </div>
  );
}
