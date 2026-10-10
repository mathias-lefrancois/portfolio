import type { ReactNode } from "react";

// Placeholder until the stories are written. Search "Lorem" before any push: every push goes live.
export const STORY_PLACEHOLDER =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

type StoryRowProps = {
  period: string;
  title: string;
  sub: string;
  children: ReactNode;
};

// One step of the path: the name on a third, its story on the other two, a thin line between them.
export function StoryRow({ period, title, sub, children }: StoryRowProps) {
  return (
    <li className="grid gap-3 border-t border-border py-5.5 last:border-b md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-0">
      <div className="md:pr-8">
        <span className="block text-sm text-front-muted">{period}</span>
        <h3 className="mt-1 text-[clamp(20px,1.8vw,24px)] leading-tight tracking-[-0.01em]">
          {title}
        </h3>
        <span className="mt-1 block text-sm text-front-muted">{sub}</span>
      </div>
      <p className="max-w-[60ch] whitespace-pre-line text-front-secondary md:pl-8 md:shadow-[inset_1px_0_color-mix(in_oklab,var(--accent)_45%,var(--border-strong))]">
        {children}
      </p>
    </li>
  );
}
