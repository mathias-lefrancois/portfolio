"use client";

import { createContext, useContext, type ReactNode } from "react";

const SnippetsContext = createContext<Record<string, string> | null>(null);

export function SnippetsProvider({
  snippets,
  children,
}: {
  snippets: Record<string, string>;
  children: ReactNode;
}) {
  return <SnippetsContext value={snippets}>{children}</SnippetsContext>;
}

export function useSnippets() {
  const value = useContext(SnippetsContext);
  if (value === null) {
    throw new Error("useSnippets() needs to be used inside SnippetsProvider.");
  }
  return value;
}
