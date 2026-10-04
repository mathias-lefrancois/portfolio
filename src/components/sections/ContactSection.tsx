"use client";

import { useLang } from "@/contexts/LanguageContext";
import { siteContent } from "@/data/siteContent";

const LINK_CLASSES =
  "underline decoration-accent underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-focus";

// Contact details are the same for every door.
export function ContactSection() {
  const { lang } = useLang();
  const { email, githubUrl, linkedinUrl } = siteContent.contact;
  return (
    <section id="contact" className="mx-auto max-w-3xl px-4 py-8 md:px-8">
      <h2 className="mb-6 text-2xl font-medium">
        {siteContent.sectionTitles.contact[lang]}
      </h2>
      <ul className="flex flex-col gap-2">
        <li>
          <a href={"mailto:" + email} className={LINK_CLASSES}>
            {email}
          </a>
        </li>
        {/* Brand names read the same in every language, so they are not in the data. */}
        <li>
          <a href={githubUrl} className={LINK_CLASSES}>
            GitHub
          </a>
        </li>
        <li>
          <a href={linkedinUrl} className={LINK_CLASSES}>
            LinkedIn
          </a>
        </li>
      </ul>
    </section>
  );
}
