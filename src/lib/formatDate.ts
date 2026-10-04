import type { IsoDate, Lang } from "@/data/types";
import { siteContent } from "@/data/siteContent";

function formatDate(date: IsoDate, lang: Lang): string {
  return new Intl.DateTimeFormat(lang, {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}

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
