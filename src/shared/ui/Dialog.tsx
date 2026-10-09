"use client";

import type { ReactNode, RefObject } from "react";
import { X } from "lucide-react";
import { useLang } from "@/shared/lang/LanguageContext";
import { siteContent } from "@/shared/data/siteContent";

// Generic native <dialog>, shared by the CV and the gallery video.

type DialogSize = "small" | "large";

// Full class names: Tailwind only generates classes it finds written out.
const SIZE_CLASSES: Record<DialogSize, string> = {
  small: "max-w-sm",
  large: "max-w-3xl",
};

type DialogProps = {
  ref: RefObject<HTMLDialogElement | null>;
  title: string;
  size?: DialogSize;
  onClose?: () => void;
  children: ReactNode;
};

export function Dialog({
  ref,
  title,
  size = "small",
  onClose,
  children,
}: DialogProps) {
  const { lang } = useLang();
  return (
    <dialog
      // Backdrop clicks land on <dialog> itself.
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          ref.current?.close();
        }
      }}
      onClose={onClose}
      ref={ref}
      className={`m-auto w-[calc(100%-2rem)] rounded-md border border-border bg-surface p-0 text-front backdrop:bg-black/60 backdrop:backdrop-blur-sm ${SIZE_CLASSES[size]}`}
    >
      {/* Padding here, not on <dialog>: inner clicks hit a child. */}
      <div className="flex flex-col gap-5 p-6">
        <div className="flex items-center justify-between gap-6">
          <h2 className="text-lg font-medium">{title}</h2>
          <button
            onClick={() => ref.current?.close()}
            className="flex cursor-pointer items-center gap-1 text-sm text-front-muted hover:text-front focus-visible:outline-2 focus-visible:outline-focus"
          >
            {siteContent.ui.close[lang]}
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
