"use client";

import { useSnippets } from "@/features/projects/SnippetsContext";
import type { Snippet } from "@/shared/data/types";

type CodeBlockProps = {
  code: Snippet;
};

export function CodeBlock({ code }: CodeBlockProps) {
  const html = useSnippets()[code.source];
  return (
    <figure className="rounded-lg border border-border bg-surface">
      <figcaption className="border-b border-border px-4 py-2 font-mono text-xs text-front-muted">
        {code.file}
      </figcaption>
      <div
        className="text-xs leading-relaxed"
        dangerouslySetInnerHTML={{ __html: html }}
        style={{ counterReset: `line ${code.startLine - 1}` }}
      />
    </figure>
  );
}
