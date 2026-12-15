import Link from "next/link";

import { ROUTES } from "@/lib/navigation-paths";

export default function ItemsNotFound() {
  return (
    <div className="flex flex-col items-center gap-2 py-16 text-center">
      <h2 className="text-xl font-semibold">
        This item type doesn&apos;t exist
      </h2>
      <Link href={ROUTES.DASHBOARD} className="text-sm underline">
        Back to dashboard
      </Link>
    </div>
  );
}
