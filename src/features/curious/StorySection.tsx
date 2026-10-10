"use client";

import { useLang } from "@/shared/lang/LanguageContext";
import { siteContent } from "@/shared/data/siteContent";
import { Section } from "@/shared/ui/Section";

// Only the curious door lists this section, so there is no depth to handle.
export function StorySection() {
  const { lang } = useLang();
  return (
    <Section id="story">
      <div className="flex max-w-[62ch] flex-col gap-4 text-[clamp(19px,1.9vw,24px)] leading-normal font-light text-front-secondary">
        {siteContent.story.map((paragraph, index) => (
          <p key={index}>{paragraph[lang]}</p>
        ))}
      </div>
    </Section>
  );
}
