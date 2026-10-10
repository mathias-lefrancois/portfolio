"use client";

import { useLang } from "@/shared/lang/LanguageContext";
import { siteContent } from "@/shared/data/siteContent";
import { FileText } from "lucide-react";

// CV in the site's language; both PDFs are also offered in the page.

export function CvButton() {
  const { lang } = useLang();
  return (
    <a
      href={siteContent.cvFiles[lang]}
      target="_blank"
      rel="noopener noreferrer"
      className="line-button-main flex min-h-10 items-center gap-1.5 text-[15px] focus-visible:outline-2 focus-visible:outline-focus"
    >
      <FileText className="size-4" aria-hidden="true" />
      {siteContent.ui.cv.button}
    </a>
  );
}
