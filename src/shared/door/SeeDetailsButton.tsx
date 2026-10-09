"use client";

import { useLang } from "@/shared/lang/LanguageContext";
import { useDoor } from "@/shared/door/DoorContext";
import { siteContent } from "@/shared/data/siteContent";
import { ArrowRightFromLine } from "lucide-react";

// From a recruiter summary to the same entry in the dev view.

type SeeDetailsProps = {
  targetId: string;
};

export function SeeDetailsButton({ targetId }: SeeDetailsProps) {
  const { lang } = useLang();
  const { setDoor, targetRef } = useDoor();
  return (
    <button
      className="mt-2 flex cursor-pointer items-center gap-1 self-start text-sm underline decoration-accent underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-focus"
      onClick={() => {
        // Target first: the dev view reads it when it opens.
        targetRef.current = targetId;
        setDoor("dev");
      }}
    >
      {siteContent.ui.seeDetails[lang]}
      <ArrowRightFromLine className="size-4" aria-hidden="true" />
    </button>
  );
}
