import "server-only";

import { cacheTag } from "next/cache";

import { and, desc, eq } from "drizzle-orm";

import { db } from "@/db";
import { item } from "@/db/schema";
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
