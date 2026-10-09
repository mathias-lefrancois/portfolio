import type { ReactNode } from "react";

// Generic segmented switch, shared by the header toggles.

type ToggleGroupProps<T extends string> = {
  options: { value: T; label: string; content: ReactNode }[];
  value: T;
  onChange: (value: T) => void;
};

export function ToggleGroup<T extends string>({
  options,
  value,
  onChange,
}: ToggleGroupProps<T>) {
  return (
    <div className="flex rounded-md border border-border p-0.5">
      {options.map((option) => (
        <button
          className="cursor-pointer rounded border border-transparent px-1 sm:px-2 py-1 text-sm text-front-muted hover:text-front focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus aria-pressed:border-accent aria-pressed:text-front"
          key={option.value}
          aria-label={option.label}
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.content}
        </button>
      ))}
    </div>
  );
}
