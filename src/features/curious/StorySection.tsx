"use client";

import { useLang } from "@/shared/lang/LanguageContext";
import { siteContent } from "@/shared/data/siteContent";

// Only the curious door lists this section, so there is no depth to handle.
export function StorySection() {
  const { lang } = useLang();
  return (
    <section id="story" className="mx-auto max-w-3xl px-4 py-8 md:px-8">
      <h2 className="mb-6 text-2xl font-medium">
        {siteContent.sectionTitles.story[lang]}
      </h2>
      <div className="flex flex-col gap-4">
        {siteContent.story.map((paragraph, index) => (
          <p key={index}>{paragraph[lang]}</p>
        ))}
      </div>
    </section>
  );
}
