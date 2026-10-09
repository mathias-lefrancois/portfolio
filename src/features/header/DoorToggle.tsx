"use client";

import { ToggleGroup } from "@/shared/ui/ToggleGroup";

import type { DoorId } from "@/shared/data/types";
import { siteContent } from "@/shared/data/siteContent";
import {
  BriefcaseBusiness,
  Terminal,
  Eye,
  type LucideIcon,
} from "lucide-react";
import { useLang } from "@/shared/lang/LanguageContext";
import { useDoor } from "@/shared/door/DoorContext";

// Door switch in the header, once a door is chosen.

const DOOR_ICONS: Record<DoorId, LucideIcon> = {
  recruiter: BriefcaseBusiness,
  dev: Terminal,
  curious: Eye,
};

export function DoorToggle() {
  const { door, setDoor } = useDoor();
  const { lang } = useLang();
  const options = siteContent.doors.map((doorData) => {
    const Icon = DOOR_ICONS[doorData.id];
    return {
      value: doorData.id,
      label: doorData.name[lang],
      content: (
        <span className="flex items-center gap-1.5">
          <Icon className="size-4" aria-hidden="true" />
          {/* Icon only below md, to fit the header. */}
          <span className="hidden md:inline">{doorData.name[lang]}</span>
        </span>
      ),
    };
  });
  if (door === null) {
    return null;
  }
  return <ToggleGroup options={options} value={door} onChange={setDoor} />;
}
