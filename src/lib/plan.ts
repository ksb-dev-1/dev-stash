import "server-only";

import { and, eq, inArray } from "drizzle-orm";

import { db } from "@/db";
import { subscription } from "@/db/schema";

export const FREE_ITEM_LIMIT = 5;

const PRO_STATUSES = ["active", "trialing"];

export async function isProUser(userId: string) {
  const [row] = await db
    .select({ id: subscription.id })
    .from(subscription)
    .where(
      and(
        eq(subscription.userId, userId),
        inArray(subscription.status, PRO_STATUSES),
      ),
    )
    .limit(1);

  return row !== undefined;
}
