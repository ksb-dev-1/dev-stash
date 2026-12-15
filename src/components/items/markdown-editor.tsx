"use client";

import { useState } from "react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { CopyButton } from "@/components/items/copy-button";
import { cn } from "@/lib/utils";

type MarkdownEditorProps = {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  invalid?: boolean;
  placeholder?: string;
};

export function MarkdownEditor({
  id,
  value,
  onChange,
  onBlur,
  invalid,
  placeholder,
}: MarkdownEditorProps) {
  const [tab, setTab] = useState<"write" | "preview">("write");

  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border",
        invalid && "border-destructive",
      )}
    >
      <div className="flex items-center justify-between border-b bg-muted px-2 py-1.5">
        <div className="flex gap-1">
          <TabButton active={tab === "write"} onClick={() => setTab("write")}>
            Write
          </TabButton>
          <TabButton
            active={tab === "preview"}
            onClick={() => setTab("preview")}
          >
            Preview
          </TabButton>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground uppercase">
            Markdown
          </span>
          <CopyButton text={value} />
        </div>
      </div>

      {tab === "write" ? (
        <textarea
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
          aria-invalid={invalid}
          placeholder={placeholder}
          className="block max-h-80 min-h-40 w-full resize-y bg-transparent p-3 text-sm outline-none field-sizing-content placeholder:text-muted-foreground"
        />
      ) : (
        <div className="prose prose-sm max-h-80 min-h-40 max-w-none overflow-y-auto p-3 dark:prose-invert prose-code:before:content-none prose-code:after:content-none">
          {value.trim() ? (
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{value}</ReactMarkdown>
          ) : (
            <p className="text-muted-foreground">Nothing to preview.</p>
          )}
        </div>
      )}
    </div>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-md px-3 py-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
        active && "bg-background text-foreground shadow-sm",
      )}
    >
      {children}
    </button>
  );
}
