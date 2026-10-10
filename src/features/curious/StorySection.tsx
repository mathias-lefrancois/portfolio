"use client";

import { useLang } from "@/shared/lang/LanguageContext";
import { siteContent } from "@/shared/data/siteContent";

// Only the curious door lists this section, so there is no depth to handle.
export function StorySection() {
  const { lang } = useLang();
  return (
    <section id="story" className="mx-auto max-w-3xl px-4 py-8 md:px-8">
      <h2 className="section-title">{siteContent.sectionTitles.story[lang]}</h2>
      <div className="flex max-w-[62ch] flex-col gap-4 text-[clamp(19px,1.9vw,24px)] leading-normal font-light text-front-secondary">
        {siteContent.story.map((paragraph, index) => (
          <p key={index}>{paragraph[lang]}</p>
        ))}
      </div>
    </section>
  );
}
