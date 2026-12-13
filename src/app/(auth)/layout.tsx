import type { ReactNode } from "react";

// Shared layout for the sign-up, sign-in, verify-email and password pages.
// The (auth) folder is a route group: the brackets keep it out of the URL, so
// (auth)/sign-up/page.tsx is served at /sign-up.
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex flex-1 items-center justify-center p-6">
      <div className="w-full max-w-sm">{children}</div>
    </main>
  );
}
