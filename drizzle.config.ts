import { loadEnvConfig } from "@next/env";
import { defineConfig } from "drizzle-kit";

import { requireEnv } from "./src/lib/env";

// drizzle-kit runs outside Next.js, so load the .env files the same way
// Next.js does (Next.js docs: "Loading Environment Variables with @next/env").
loadEnvConfig(process.cwd());

export default defineConfig({
  dialect: "postgresql",
  // The schema folder's index re-exports every table, so drizzle-kit sees
  // exactly the tables the app imports.
  schema: "./src/db/schema/index.ts",
  // Generated SQL migrations live here. Commit this folder.
  out: "./drizzle",
  dbCredentials: {
    url: requireEnv("DATABASE_URL"),
  },
});
