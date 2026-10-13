"use client";

import Link from "next/link";
import { siteContent } from "@/shared/data/siteContent";
import { useLang } from "@/shared/lang/LanguageContext";

// Served by GitHub Pages for any unknown address: the site's look, its language, a way back.

export default function NotFound() {
  const { lang } = useLang();
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-4 text-center">
      <h1 className="text-[clamp(30px,3.2vw,46px)] font-light">
        {siteContent.ui.notFound.title[lang]}
      </h1>
      <Link href="/" className="line-button-main">
        {siteContent.ui.notFound.back[lang]}
      </Link>
    </main>
  );
}
