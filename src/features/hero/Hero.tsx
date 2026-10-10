"use client";

import type { Ref } from "react";
import type { Door } from "@/shared/data/types";
import { LANGS } from "@/shared/data/types";
import { siteContent } from "@/shared/data/siteContent";
import { useLang } from "@/shared/lang/LanguageContext";
import { FileText } from "lucide-react";
import { IconBrandGithub } from "@tabler/icons-react";

// Top of a door's page: the name, the door's sentence, then facts and CVs.

type HeroProps = {
  door: Door;
  headingRef: Ref<HTMLHeadingElement>;
};

export function Hero({ door, headingRef }: HeroProps) {
  const { lang } = useLang();
  return (
    <section className="mx-auto max-w-3xl px-4 pt-12 pb-[clamp(70px,11vh,110px)] md:px-8">
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="text-[clamp(48px,8vw,128px)] leading-[0.98] font-extralight tracking-[-0.03em] text-balance outline-none"
      >
        {siteContent.profile.name}
        {/* The view changed: say which door, the switch only shows it. */}
        <span className="sr-only">, {door.label[lang]}</span>
      </h1>
      <p className="mt-5 max-w-[46ch] text-[clamp(19px,1.9vw,25px)] leading-[1.4] font-light text-front-secondary">
        {door.lede[lang]}
      </p>
      {door.facts && (
        <ul className="mt-5.5 flex flex-wrap text-sm text-front-secondary max-sm:flex-col max-sm:gap-1">
          {door.facts.map((fact, index) => (
            <li
              key={index}
              // Phone: one fact per line, so no separator starts a line.
              className="py-0.5 sm:not-first:before:mx-3 sm:not-first:before:inline-block sm:not-first:before:h-[0.9em] sm:not-first:before:w-px sm:not-first:before:bg-[color-mix(in_oklab,var(--accent)_55%,var(--border-strong))] sm:not-first:before:align-[-0.1em] sm:not-first:before:content-['']"
            >
              {fact[lang]}
            </li>
          ))}
        </ul>
      )}
      {/* Recruiters look for the CV first: both PDFs, right at the top. */}
      {door.id === "recruiter" && (
        <div className="mt-5 flex flex-wrap gap-x-6.5 gap-y-2.5">
          {LANGS.map((code) => (
            <a
              key={code}
              href={siteContent.cvFiles[code]}
              target="_blank"
              rel="noopener noreferrer"
              className={`${code === lang ? "line-button-main" : "line-button"} flex items-center gap-1.5 text-[15px] focus-visible:outline-2 focus-visible:outline-focus`}
            >
              <FileText className="size-4" aria-hidden="true" />
              {siteContent.ui.cv.byLang[code][lang]}
            </a>
          ))}
          <a
            href={siteContent.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="line-button flex items-center gap-1.5 text-[15px] focus-visible:outline-2 focus-visible:outline-focus"
          >
            <IconBrandGithub className="size-4" aria-hidden="true" />
            {siteContent.ui.github}
          </a>
        </div>
      )}
    </section>
  );
}
