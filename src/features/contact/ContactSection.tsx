"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/shared/lang/LanguageContext";
import { siteContent } from "@/shared/data/siteContent";
import { Check, Copy } from "lucide-react";
import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";
import { Section } from "@/shared/ui/Section";
import { ExternalLink } from "@/shared/ui/ExternalLink";
import { CvLinks } from "@/shared/ui/CvLinks";

const COPIED_DELAY = 2500;

// Final call: the address in large type, a button to copy it, then the other ways in.
export function ContactSection() {
  const { lang } = useLang();
  const { email, githubUrl, linkedinUrl } = siteContent.contact;
  const [copied, setCopied] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);
  // Leaving the page must not leave a timer behind.
  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      // A new copy restarts the delay, so the message stays its full time.
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(
        () => setCopied(false),
        COPIED_DELAY,
      );
    } catch {
      // Clipboard refused (permissions, old browser): the address stays selectable.
    }
  }
  return (
    <Section id="contact">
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
          className="line-button-main flex cursor-pointer items-center gap-1.5 text-[15px]"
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
        <CvLinks />
        <ExternalLink href={githubUrl}>
          <IconBrandGithub className="size-4" aria-hidden="true" />
          {siteContent.ui.github}
        </ExternalLink>
        <ExternalLink href={linkedinUrl}>
          <IconBrandLinkedin className="size-4" aria-hidden="true" />
          {/* Brand name: not translated, so not in the data. */}
          LinkedIn
        </ExternalLink>
      </p>
    </Section>
  );
}
