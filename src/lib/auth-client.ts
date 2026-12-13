import { inferAdditionalFields } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

import type { auth } from "@/lib/auth";

// `import type`, not a plain import: only the server's type is needed here, so
// none of auth.ts (database, secrets, email) can end up in the browser bundle.
export const authClient = createAuthClient({
  plugins: [inferAdditionalFields<typeof auth>()],
});
