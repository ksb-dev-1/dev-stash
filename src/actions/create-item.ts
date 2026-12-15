"use server";

import { updateTag } from "next/cache";

import { eq } from "drizzle-orm";

import { db } from "@/db";
import { item } from "@/db/schema";
import { FREE_ITEM_LIMIT, isProUser } from "@/lib/plan";
import { getCurrentUser } from "@/lib/session";
import { type ItemFormValues, itemSchema } from "@/validation/item-validation";

type CreateItemResult = { ok: true; id: string } | { ok: false; error: string };

export async function createItem(
  values: ItemFormValues,
): Promise<CreateItemResult> {
  const { id: userId } = await getCurrentUser();

  const parsed = itemSchema.safeParse(values);

  if (!parsed.success) {
    return { ok: false, error: "Please check the form and try again." };
  }

  const data = parsed.data;

  try {
    if (!(await isProUser(userId))) {
      const itemCount = await db.$count(item, eq(item.userId, userId));

      if (itemCount >= FREE_ITEM_LIMIT) {
        return {
          ok: false,
          error: `The free plan includes ${FREE_ITEM_LIMIT} items. Upgrade to Pro for unlimited items.`,
        };
      }
    }

    const [created] = await db
      .insert(item)
      .values({
        userId,
        type: data.type,
        title: data.title,
        description: data.description || null,
        content: "content" in data ? data.content : null,
        language: "language" in data ? data.language || null : null,
        url: "url" in data ? data.url : null,
      })
      .returning({ id: item.id });

    updateTag(`items:${userId}`);

    return { ok: true, id: created.id };
  } catch (error) {
    console.error("Create item error:", error);

    return { ok: false, error: "Something went wrong. Please try again." };
  }
}
