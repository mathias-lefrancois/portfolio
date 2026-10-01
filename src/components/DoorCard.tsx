"use client";

import type { Door } from "@/data/types";
import { useLang } from "@/contexts/LanguageContext";

type DoorCardProps = {
  door: Door;
};

export function DoorCard({ door }: DoorCardProps) {
  const { lang } = useLang();
  return (
    <article data-door={door.id}>
      <p>{door.wordsAndTime[lang]}</p>
      <h2>
        <button>{door.label[lang]}</button>
      </h2>
      <p>{door.sub[lang]}</p>
      <p>{door.description[lang]}</p>
      <ul>
        {door.checks.map((check, index) => (
          <li key={index}>{check[lang]}</li>
        ))}
      </ul>
      <p>{door.sample[lang]}</p>
    </article>
  );
}
