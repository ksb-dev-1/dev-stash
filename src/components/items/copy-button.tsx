"use client";

import { Copy } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

export function CopyButton({
  text,
  iconOnly = false,
}: {
  text: string;
  iconOnly?: boolean;
}) {
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard.");
    } catch {
      toast.error("Couldn't copy. Please copy it manually.");
    }
  }

  if (iconOnly) {
    return (
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        onClick={copy}
        disabled={!text}
        aria-label="Copy"
        className="text-muted-foreground"
      >
        <Copy />
      </Button>
    );
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={copy}
      disabled={!text}
      className="h-7 text-muted-foreground"
    >
      <Copy />
      Copy
    </Button>
  );
}
