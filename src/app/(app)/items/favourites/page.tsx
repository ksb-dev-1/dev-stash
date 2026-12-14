import { Suspense } from "react";

import { getCurrentUser } from "@/lib/session";

export default function FavouritesPage() {
  return (
    <Suspense fallback={null}>
      <FavouritesContent />
    </Suspense>
  );
}

async function FavouritesContent() {
  await getCurrentUser();

  return (
    <div>
      <h1 className="text-2xl font-bold">Favourites</h1>
      <p className="mt-1 text-muted-foreground">
        Your favourite items will show up here.
      </p>
    </div>
  );
}
