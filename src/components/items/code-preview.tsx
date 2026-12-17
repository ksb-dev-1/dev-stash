import "server-only";

import { type BundledLanguage, bundledLanguages, codeToHtml } from "shiki";

const PREVIEW_LINES = 8;

async function highlightCode(code: string, lang: BundledLanguage | "text") {
  "use cache";

  return codeToHtml(code, {
    lang,
    themes: { light: "github-light", dark: "github-dark" },
  });
}

export async function CodePreview({
  code,
  language,
}: {
  code: string;
  language: string | null;
}) {
  const lang =
    language && language in bundledLanguages
      ? (language as BundledLanguage)
      : "text";

  const html = await highlightCode(
    code.split("\n").slice(0, PREVIEW_LINES).join("\n"),
    lang,
  );

  return (
    <div
      className="text-xs [&_pre]:overflow-hidden [&_pre]:bg-transparent! [&_pre]:font-mono"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
