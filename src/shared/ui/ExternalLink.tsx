import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

// A link that leaves the site: new tab, and an arrow that says so.

type ExternalLinkProps = {
  href: string;
  children: ReactNode;
};

export function ExternalLink({ href, children }: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className="line-button flex items-center gap-1.5"
    >
      {children}
      <ArrowUpRight className="size-4" aria-hidden="true" />
    </a>
  );
}
