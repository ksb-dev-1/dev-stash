import { CopyButton } from "@/components/items/copy-button";
import type { Item } from "@/components/items/item-card";
import { ItemTypeBadge } from "@/components/items/item-type-badge";
import { RelativeDate } from "@/components/items/relative-date";
import { getLanguageExtension } from "@/lib/code-languages";

export function ItemRow({ item }: { item: Item }) {
  const isCode = item.type === "snippet" || item.type === "command";
  const copyText = (item.type === "link" ? item.url : item.content) ?? "";

  return (
    <article className="flex items-center gap-3 rounded-xl border bg-card px-4 py-3">
      <ItemTypeBadge type={item.type} className="size-8 rounded-md" />

      <h2 className="min-w-0 flex-1 truncate font-semibold">{item.title}</h2>

      {isCode && (
        <span className="rounded-md border bg-muted px-1.5 py-0.5 font-mono text-xs text-muted-foreground">
          {getLanguageExtension(item.language)}
        </span>
      )}

      <span className="hidden text-xs text-muted-foreground sm:inline">
        <RelativeDate date={item.createdAt} />
      </span>

      <CopyButton text={copyText} iconOnly />
    </article>
  );
}
