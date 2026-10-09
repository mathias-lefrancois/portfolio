"use client";

import { useLang } from "@/shared/lang/LanguageContext";
import { siteContent } from "@/shared/data/siteContent";
import { LANGS, LANGUAGES_NAMES } from "@/shared/data/types";
import { useRef } from "react";
import { FileText } from "lucide-react";
import { Dialog } from "@/shared/ui/Dialog";

// CV button and its language dialog (native <dialog>).

export function CvButton() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { lang } = useLang();

  function openDialog() {
    dialogRef.current?.showModal();
    // Site language preselected. Not autoFocus: React runs it on mount, dialog closed.
    dialogRef.current
      ?.querySelector<HTMLElement>('[aria-current="true"]')
      ?.focus();
  }

  return (
    <>
      {/* Same frame as the toggles next to it. */}
      <div className="flex rounded-md border border-border p-0.5">
        <button
          onClick={openDialog}
          className="flex cursor-pointer items-center gap-1 rounded border border-transparent px-1 py-1 text-sm text-front-muted hover:text-front focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:px-2"
        >
          <FileText className="size-4" aria-hidden="true" />
          {/* Hidden on phones, still read by screen readers. */}
          <span className="sr-only sm:not-sr-only">
            {siteContent.ui.cv.button}
          </span>
        </button>
      </div>
      <Dialog ref={dialogRef} title={siteContent.ui.cv.title[lang]}>
        <ul className="grid grid-cols-2 gap-2">
          {LANGS.map((code) => (
            <li key={code}>
              <a
                href={siteContent.cvFiles[code]}
                target="_blank"
                rel="noopener noreferrer"
                lang={code} // "English" read in English, even on the French site, and reverse
                aria-current={code === lang ? "true" : undefined}
                onClick={() => dialogRef.current?.close()}
                className="block rounded-md border border-border px-4 py-3 text-center hover:border-accent focus-visible:outline-2 focus-visible:outline-focus aria-current:border-accent"
              >
                {LANGUAGES_NAMES[code]}
              </a>
            </li>
          ))}
        </ul>
      </Dialog>
    </>
  );
}
