import type { IsoDate, Lang } from "@/shared/data/types";
import { siteContent } from "@/shared/data/siteContent";

// ISO dates shown in the visitor's language.

function formatDate(date: IsoDate, lang: Lang): string {
  return new Intl.DateTimeFormat(lang, {
    month: "short",
    year: "numeric",
    timeZone: "UTC", // else "2026-04" shows as March west of UTC
  }).format(new Date(date));
}

// Range, ongoing period, or single date.
export function formatPeriod(
  start: IsoDate,
  ongoing: boolean,
  lang: Lang,
  end?: IsoDate,
): string {
  if (end !== undefined) {
    return formatDate(start, lang) + " – " + formatDate(end, lang);
  } else if (ongoing) {
    return formatDate(start, lang) + " – " + siteContent.ui.present[lang];
  } else {
    return formatDate(start, lang);
  }
}
