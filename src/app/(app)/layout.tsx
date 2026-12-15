import type { ReactNode } from "react";

import { Sidebar } from "@/components/dashboard/sidebar";
import { Topbar } from "@/components/dashboard/topbar";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-[calc(100svh-var(--navbar-height))]">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Topbar />
        <main className="flex-1 overflow-y-auto p-4 mx-auto max-w-6xl w-full bg-gray-800">
          {children}
        </main>
      </div>
    </div>
  );
}
