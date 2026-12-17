import { type Item, ItemCard } from "@/components/items/item-card";
import { ItemRow } from "@/components/items/item-row";
import type { ItemView } from "@/components/items/view-toggle";

export function ItemList({
  items,
  emptyText,
  view = "grid",
}: {
  items: Item[];
  emptyText: string;
  view?: ItemView;
}) {
  if (items.length === 0) {
    return (
      <div className="rounded-lg border border-dashed p-10 text-center">
        <p className="font-medium">{emptyText}</p>
        <p className="text-sm text-muted-foreground">
          Click &quot;New Item&quot; to create your first one.
        </p>
      </div>
    );
  }

  if (view === "list") {
    return (
      <div className="flex flex-col gap-2">
        {items.map((item) => (
          <ItemRow key={item.id} item={item} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
}
