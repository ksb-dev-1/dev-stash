import "server-only";

import { cacheTag } from "next/cache";

import { and, count, desc, eq } from "drizzle-orm";

import { db } from "@/db";
import { item, itemType } from "@/db/schema";
import type { ItemType } from "@/lib/item-types";
import { getCurrentUser } from "@/lib/session";

export async function getItemsByType(type: ItemType) {
  const user = await getCurrentUser();
  return getItemsCached(user.id, type);
}

async function getItemsCached(userId: string, type: ItemType) {
  "use cache";
  cacheTag(`items:${userId}`);

  return db
    .select()
    .from(item)
    .where(and(eq(item.userId, userId), eq(item.type, type)))
    .orderBy(desc(item.createdAt));
}

export async function getItemCounts() {
  const user = await getCurrentUser();
  return getItemCountsCached(user.id);
}

async function getItemCountsCached(userId: string) {
  "use cache";
  cacheTag(`items:${userId}`);

  const rows = await db
    .select({ type: item.type, count: count() })
    .from(item)
    .where(eq(item.userId, userId))
    .groupBy(item.type);

  const counts = Object.fromEntries(
    itemType.enumValues.map((type) => [type, 0]),
  ) as Record<ItemType, number>;

  for (const row of rows) {
    counts[row.type] = row.count;
  }

  return counts;
}
