import { Suspense } from "react";

import { getCurrentUser } from "@/lib/session";

export default function DashboardPage() {
  return (
    <Suspense fallback={null}>
      <DashboardContent />
    </Suspense>
  );
}

async function DashboardContent() {
  await getCurrentUser();

  return (
    <div>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p>Collections</p>
      <p>Pinned</p>
    </div>
  );
}
