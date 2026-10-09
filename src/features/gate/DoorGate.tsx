"use client";

import { siteContent } from "@/shared/data/siteContent";
import { DoorCard } from "@/features/gate/DoorCard";
import { useLang } from "@/shared/lang/LanguageContext";

// Landing screen: the question and the three doors.

export function DoorGate() {
  const { lang } = useLang();
  return (
    <section className="px-4 py-8 md:px-8">
      <div className="mx-auto mb-8 max-w-6xl">
        <h1 className="text-3xl font-medium whitespace-pre-line md:text-4xl">
          {siteContent.ui.gate.title[lang]}
        </h1>
        <p className="mt-3 text-front-muted">
          {siteContent.ui.gate.subtitle[lang]}
        </p>
      </div>
      <div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-3">
        {siteContent.doors.map((door) => (
          <DoorCard key={door.id} door={door} />
        ))}
      </div>
    </section>
  );
}
