import {
  Code,
  FileIcon,
  ImageIcon,
  LinkIcon,
  type LucideIcon,
  Sparkles,
  StickyNote,
  Terminal,
} from "lucide-react";

import type { itemType } from "@/db/schema";

// "snippet" | "prompt" | ... taken from the item_type enum in the schema.
export type ItemType = (typeof itemType.enumValues)[number];

type ItemTypeInfo = {
  type: ItemType;
  label: string;
  slug: string;
  icon: LucideIcon;
  color: string;
};

// Everything the UI needs to show an item type, in one place. The sidebar,
// the /items/[type] page and later the item cards and forms all read it.
export const ITEM_TYPES: ItemTypeInfo[] = [
  {
    type: "snippet",
    label: "Snippets",
    slug: "snippets",
    icon: Code,
    color: "text-blue-500",
  },
  {
    type: "prompt",
    label: "Prompts",
    slug: "prompts",
    icon: Sparkles,
    color: "text-purple-500",
  },
  {
    type: "command",
    label: "Commands",
    slug: "commands",
    icon: Terminal,
    color: "text-orange-500",
  },
  {
    type: "note",
    label: "Notes",
    slug: "notes",
    icon: StickyNote,
    color: "text-yellow-500",
  },
  {
    type: "file",
    label: "Files",
    slug: "files",
    icon: FileIcon,
    color: "text-gray-500",
  },
  {
    type: "image",
    label: "Images",
    slug: "images",
    icon: ImageIcon,
    color: "text-pink-500",
  },
  {
    type: "link",
    label: "Links",
    slug: "links",
    icon: LinkIcon,
    color: "text-emerald-500",
  },
];

// Finds the type for a URL like /items/snippets. Undefined for anything else.
export function getItemTypeBySlug(slug: string) {
  return ITEM_TYPES.find((itemType) => itemType.slug === slug);
}
