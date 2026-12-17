import { CodePreview } from "@/components/items/code-preview";
import { CopyButton } from "@/components/items/copy-button";
import { ItemTypeBadge } from "@/components/items/item-type-badge";
import { RelativeDate } from "@/components/items/relative-date";
import type { item } from "@/db/schema";
import { getLanguageLabel } from "@/lib/code-languages";

export type Item = typeof item.$inferSelect;

export function ItemCard({ item }: { item: Item }) {
  const isCode = item.type === "snippet" || item.type === "command";
  const copyText = (item.type === "link" ? item.url : item.content) ?? "";

  return (
    <article className="flex flex-col gap-3 rounded-xl border bg-card p-4">
      <div className="flex items-center gap-3">
        <ItemTypeBadge type={item.type} className="size-8 rounded-md" />
        <h2 className="line-clamp-1 font-semibold break-all">{item.title}</h2>
      </div>

      {item.description && (
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {item.description}
        </p>
      )}

      <div className="relative max-h-52 min-h-36 flex-1 overflow-hidden rounded-lg bg-muted p-3">
        {item.type === "link" ? (
          <p className="text-sm break-all text-muted-foreground">{item.url}</p>
        ) : isCode ? (
          <CodePreview code={item.content ?? ""} language={item.language} />
        ) : (
          <p className="text-sm whitespace-pre-wrap text-muted-foreground">
            {item.content}
          </p>
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-linear-to-t from-muted to-transparent" />
      </div>

      <div className="flex items-center justify-between gap-2">
        <p className="flex gap-2 text-xs text-muted-foreground">
          {isCode && (
            <span>{getLanguageLabel(item.language ?? undefined)}</span>
          )}
          <RelativeDate date={item.createdAt} />
        </p>
        <CopyButton text={copyText} iconOnly />
      </div>
    </article>
  );
}
