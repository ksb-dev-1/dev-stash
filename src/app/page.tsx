import { HomeActions } from "@/components/home-actions";

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center px-4 pt-24 text-center">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Better Auth Tutorial
      </h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        Email, Google and GitHub sign-in with Better Auth, Drizzle and Neon.
      </p>
      <div className="mt-8">
        <HomeActions />
      </div>
    </main>
  );
}
