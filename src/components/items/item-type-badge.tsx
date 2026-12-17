import { ITEM_TYPES } from "@/lib/item-types";
import { cn } from "@/lib/utils";

export function ItemTypeBadge({
  type,
  className,
}: {
  type: string;
  className?: string;
}) {
  const option = ITEM_TYPES.find((itemType) => itemType.type === type);

  if (!option) return null;

  const Icon = option.icon;

  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-full bg-current/15 [&_svg]:size-4.5",
        option.color,
        className,
      )}
    >
      <Icon />
    </span>
  );
}
