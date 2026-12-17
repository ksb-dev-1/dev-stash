"use client";

import { useState } from "react";

import Editor from "@monaco-editor/react";
import { useTheme } from "next-themes";

import { CopyButton } from "@/components/items/copy-button";
import { getLanguageLabel } from "@/lib/code-languages";
import { cn } from "@/lib/utils";

const MIN_HEIGHT = 120;
const MAX_HEIGHT = 320;

type CodeEditorProps = {
  value: string;
  onChange: (value: string) => void;
  language?: string;
  invalid?: boolean;
};

export function CodeEditor({
  value,
  onChange,
  language,
  invalid,
}: CodeEditorProps) {
  const { resolvedTheme } = useTheme();
  const [height, setHeight] = useState(MIN_HEIGHT);

  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border",
        invalid && "border-destructive",
      )}
    >
      <div className="flex items-center justify-between border-b bg-muted px-3 py-1.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-3 rounded-full bg-red-500" />
          <span className="size-3 rounded-full bg-yellow-500" />
          <span className="size-3 rounded-full bg-green-500" />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground uppercase">
            {getLanguageLabel(language)}
          </span>
          <CopyButton text={value} />
        </div>
      </div>

      <Editor
        height={height}
        language={language || "plaintext"}
        theme={resolvedTheme === "dark" ? "vs-dark" : "light"}
        value={value}
        onChange={(newValue) => onChange(newValue ?? "")}
        loading={<div style={{ height }} className="w-full bg-muted/50" />}
        beforeMount={(monaco) => {
          const diagnostics = {
            noSemanticValidation: true,
            noSyntaxValidation: true,
          };
          monaco.typescript.typescriptDefaults.setDiagnosticsOptions(
            diagnostics,
          );
          monaco.typescript.javascriptDefaults.setDiagnosticsOptions(
            diagnostics,
          );
        }}
        onMount={(editor) => {
          const updateHeight = () =>
            setHeight(
              Math.min(
                MAX_HEIGHT,
                Math.max(MIN_HEIGHT, editor.getContentHeight()),
              ),
            );
          editor.onDidContentSizeChange(updateHeight);
          updateHeight();
        }}
        options={{
          ariaLabel: "Content", // what screen readers call the editor
          fontSize: 13,
          minimap: { enabled: false }, // hide the small code preview on the right
          scrollBeyondLastLine: false, // no empty space after the last line
          wordWrap: "on", // long lines wrap instead of scrolling sideways
          tabSize: 2, // Tab key = 2 spaces
          folding: false, // no arrows to collapse code blocks
          lineNumbersMinChars: 3, // narrower line number column
          overviewRulerLanes: 0, // hide the marker strip on the right edge
          padding: { top: 8, bottom: 8 },
          automaticLayout: true, // resize when the dialog changes size
          scrollbar: { alwaysConsumeMouseWheel: false },
        }}
      />
    </div>
  );
}
