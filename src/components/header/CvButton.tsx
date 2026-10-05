"use client";

import { useLang } from "@/contexts/LanguageContext";
import { siteContent } from "@/data/siteContent";
import { LANGS, LANGUAGES_NAMES } from "@/data/types";
import { useRef } from "react";
import { FileText, X } from "lucide-react";

export function CvButton() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { lang } = useLang();

  function openDialog() {
    dialogRef.current?.showModal();
    // React's autoFocus only focuses on mount, while the dialog is still closed,
    // so the current language is focused by hand once the dialog is open.
    dialogRef.current
      ?.querySelector<HTMLElement>('[aria-current="true"]')
      ?.focus();
  }

  return (
    <>
      {/* Same frame as the toggle groups next to it, so the header reads as one row of controls. */}
      <div className="flex rounded-md border border-border p-0.5">
        <button
          onClick={openDialog}
          className="flex cursor-pointer items-center gap-1 rounded border border-transparent px-1 py-1 text-sm text-front-muted hover:text-front focus-visible:outline-2 focus-visible:outline-focus sm:px-2"
        >
          <FileText className="size-4" aria-hidden="true" />
          {/* Hidden on phones to fit the header, but still read by screen readers. */}
          <span className="sr-only sm:not-sr-only">
            {siteContent.ui.cv.button}
          </span>
        </button>
      </div>
      <dialog
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        ref={dialogRef}
        className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-md border border-border bg-surface p-0 text-front backdrop:bg-black/60 backdrop:backdrop-blur-sm"
      >
        <div className="flex flex-col gap-5 p-6">
          <div className="flex items-center justify-between gap-6">
            <h2 className="text-lg font-medium">
              {siteContent.ui.cv.title[lang]}
            </h2>
            <button
              onClick={() => dialogRef.current?.close()}
              className="flex cursor-pointer items-center gap-1 text-sm text-front-muted hover:text-front focus-visible:outline-2 focus-visible:outline-focus"
            >
              {siteContent.ui.cv.close[lang]}
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
          <ul className="grid grid-cols-2 gap-2">
            {LANGS.map((code) => (
              <li key={code}>
                <a
                  href={siteContent.cvFiles[code]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-current={code === lang ? "true" : undefined}
                  onClick={() => dialogRef.current?.close()}
                  className="block rounded-md border border-border px-4 py-3 text-center hover:border-accent focus-visible:outline-2 focus-visible:outline-focus aria-current:border-accent"
                >
                  {LANGUAGES_NAMES[code]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}
