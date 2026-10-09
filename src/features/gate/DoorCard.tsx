"use client";

import type { Door } from "@/shared/data/types";
import { useLang } from "@/shared/lang/LanguageContext";
import { useDoor } from "@/shared/door/DoorContext";
import { Check } from "lucide-react";

// One door of the gate; the whole card selects it.

type DoorCardProps = {
  door: Door;
};

export function DoorCard({ door }: DoorCardProps) {
  const { setDoor } = useDoor();
  const { lang } = useLang();
  return (
    // data-door gives the card its door color.
    <article
      data-door={door.id}
      className="relative flex flex-col gap-3 rounded-md border border-accent bg-surface p-6"
    >
      {door.wordsAndTime[lang] && (
        <p className="font-mono text-xs text-front-muted">
          {door.wordsAndTime[lang]}
        </p>
      )}
      <h2 className="text-xl font-medium">
        {/* after: overlay stretches the click area over the whole card. */}
        <button
          onClick={() => setDoor(door.id)}
          className="cursor-pointer after:absolute after:inset-0 after:rounded-md focus-visible:outline-hidden focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-focus"
        >
          {door.label[lang]}
        </button>
      </h2>
      <p className="text-front-muted">{door.sub[lang]}</p>
      <p className="text-sm whitespace-pre-line">{door.description[lang]}</p>
      <ul className="flex flex-col gap-1 text-sm">
        {door.checks.map((check, index) => (
          <li key={index} className="flex items-start gap-2">
            <Check
              className="mt-0.5 size-4 shrink-0 text-accent"
              aria-hidden="true"
            />
            {check[lang]}
          </li>
        ))}
      </ul>
      {door.sample[lang] && (
        <p className="border-l-2 border-accent pl-3 text-sm italic">
          {door.sample[lang]}
        </p>
      )}
    </article>
  );
}
