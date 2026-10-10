"use client";

import { useEffect, useState } from "react";
import { LANGS } from "@/shared/data/types";
import { useLang } from "@/shared/lang/LanguageContext";
import { siteContent } from "@/shared/data/siteContent";
import { ArrowUpRight, Check, Copy, FileText } from "lucide-react";
import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";

const COPIED_DELAY = 2500;

// Final call (M2): the address in large type, a button to copy it, then the other ways in.
export function ContactSection() {
  const { lang } = useLang();
  const { email, githubUrl, linkedinUrl } = siteContent.contact;
  const [copied, setCopied] = useState<boolean>(false);
  useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = setTimeout(() => setCopied(false), COPIED_DELAY);
    return () => clearTimeout(timer);
  }, [copied]);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard refused (permissions, old browser): the address stays selectable.
    }
  }
  return (
    <section id="contact" className="mx-auto max-w-3xl px-4 py-8 md:px-8">
      <h2 className="section-title">
        {siteContent.sectionTitles.contact[lang]}
      </h2>
      <p className="flex flex-wrap items-baseline gap-x-5.5 gap-y-2.5">
        {/* Below the size of the section title, which it would otherwise outshine. */}
        <a
          href={`mailto:${email}`}
          className="text-[22px] leading-[1.1] font-light tracking-[-0.02em] wrap-anywhere hover:text-accent focus-visible:outline-2 focus-visible:outline-focus md:text-[clamp(26px,2.6vw,36px)]"
        >
          {email}
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="line-button-main flex cursor-pointer items-center gap-1.5 text-[15px] focus-visible:outline-2 focus-visible:outline-focus"
        >
          {copied ? (
            <Check className="size-4.5" aria-hidden="true" />
          ) : (
            <Copy className="size-4.5" aria-hidden="true" />
          )}
          {siteContent.ui.copyAddress[lang]}
        </button>
      </p>
      {/* Read by screen readers: the button itself does not change its name. */}
      <span
        role="status"
        className="mt-2 block min-h-5.5 text-sm text-front-muted"
      >
        {copied && siteContent.ui.addressCopied[lang]}
      </span>
      <p className="mt-4.5 flex flex-wrap gap-x-6.5 gap-y-3 text-[15px]">
        {LANGS.map((code) => (
          <a
            key={code}
            href={siteContent.cvFiles[code]}
            target="_blank"
            rel="noopener"
            className="line-button flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-focus"
          >
            <FileText className="size-4" aria-hidden="true" />
            {siteContent.ui.cv.byLang[code][lang]}
          </a>
        ))}
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener"
          className="line-button flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-focus"
        >
          <IconBrandGithub className="size-4" aria-hidden="true" />
          {siteContent.ui.github}
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
        <a
          href={linkedinUrl}
          target="_blank"
          rel="noopener"
          className="line-button flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-focus"
        >
          <IconBrandLinkedin className="size-4" aria-hidden="true" />
          {/* Brand name: not translated, so not in the data. */}
          LinkedIn
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </p>
    </section>
  );
}
