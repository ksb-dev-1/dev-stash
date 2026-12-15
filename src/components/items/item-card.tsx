import type { item } from "@/db/schema";
import { ITEM_TYPES } from "@/lib/item-types";

type Item = typeof item.$inferSelect;

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

export function ItemCard({ item }: { item: Item }) {
  const typeInfo = ITEM_TYPES.find((info) => info.type === item.type);
  const Icon = typeInfo?.icon;
  const preview = item.type === "link" ? item.url : item.content;

  return (
    <article className="flex flex-col gap-3 rounded-lg border bg-card p-4">
      <div className="flex items-start gap-2">
        {Icon && (
          <Icon className={`mt-0.5 shrink-0 ${typeInfo.color}`} size={16} />
        )}
        <h2 className="font-semibold break-words">{item.title}</h2>
      </div>

      {item.description && (
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {item.description}
        </p>
      )}

      {preview && (
        <pre className="line-clamp-4 rounded-md bg-muted p-3 font-mono text-xs whitespace-pre-wrap break-all">
          {preview}
        </pre>
      )}

      <p className="mt-auto text-xs text-muted-foreground">
        {dateFormat.format(item.createdAt)}
      </p>
    </article>
  );
}
