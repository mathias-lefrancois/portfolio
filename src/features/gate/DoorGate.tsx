"use client";

import { siteContent } from "@/shared/data/siteContent";
import { GateDoor } from "@/features/gate/GateDoor";
import { useLang } from "@/shared/lang/LanguageContext";
import { LangToggle } from "@/shared/lang/LangToggle";

// Landing screen: the name, the question and the three doors.

export function DoorGate() {
  const { lang } = useLang();
  return (
    // Always black, whatever the page background.
    <section className="relative h-dvh overflow-clip bg-black">
      <div className="absolute top-3.5 right-3 z-10 sm:right-8">
        <LangToggle />
      </div>
      {/* Phone: below the language switch, which would cover the name. */}
      <div className="absolute inset-x-0 top-16 px-4 text-center sm:top-[clamp(18px,5vh,50px)]">
        <h1 className="text-[clamp(38px,6vw,92px)] leading-none font-extralight tracking-tight">
          {siteContent.profile.name}
        </h1>
        <p className="mt-3 text-front-muted">
          {siteContent.ui.gate.prompt[lang]}
        </p>
      </div>
      <div className="absolute inset-x-0 top-[34svh] bottom-0 flex justify-center gap-[clamp(36px,14vw,220px)] sm:top-[27svh]">
        {siteContent.doors.map((door) => (
          <GateDoor key={door.id} door={door} />
        ))}
      </div>
    </section>
  );
}
