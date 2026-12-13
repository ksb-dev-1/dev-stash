import { toNextJsHandler } from "better-auth/next-js";

import { auth } from "@/lib/auth";

// Catch-all route: every request under /api/auth/* (sign-up, sign-in, email
// links, OAuth callbacks) is passed to Better Auth, which picks the right
// endpoint from the rest of the path.
export const { GET, POST } = toNextJsHandler(auth);
