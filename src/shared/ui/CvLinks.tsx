"use client";

import { LANGS } from "@/shared/data/types";
import { siteContent } from "@/shared/data/siteContent";
import { useLang } from "@/shared/lang/LanguageContext";
import { FileText } from "lucide-react";

// Both CV PDFs, one link per language; the parent lays them out.

type CvLinksProps = {
  highlightSiteLang?: boolean; // the site's language as the main action
};

export function CvLinks({ highlightSiteLang = false }: CvLinksProps) {
  const { lang } = useLang();
  return LANGS.map((code) => (
    <a
      key={code}
      href={siteContent.cvFiles[code]}
      target="_blank"
      rel="noopener"
      className={`${highlightSiteLang && code === lang ? "line-button-main" : "line-button"} flex items-center gap-1.5`}
    >
      <FileText className="size-4" aria-hidden="true" />
      {siteContent.ui.cv.byLang[code][lang]}
    </a>
  ));
}
