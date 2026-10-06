"use client";

import type { ReactNode, RefObject } from "react";
import { X } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import { siteContent } from "@/data/siteContent";

// Generic native <dialog>, shared by the CV and the gallery video.

type DialogProps = {
  ref: RefObject<HTMLDialogElement | null>;
  title: string;
  onClose?: () => void;
  children: ReactNode;
};

export function Dialog({ ref, title, onClose, children }: DialogProps) {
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
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-md border border-border bg-surface p-0 text-front backdrop:bg-black/60 backdrop:backdrop-blur-sm"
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
