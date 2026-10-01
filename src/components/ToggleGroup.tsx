import type { ReactNode } from "react";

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
    <div>
      {options.map((option) => (
        <button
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
