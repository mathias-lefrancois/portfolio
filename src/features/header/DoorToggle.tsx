"use client";

import { siteContent } from "@/shared/data/siteContent";
import { useLang } from "@/shared/lang/LanguageContext";
import { useDoor } from "@/shared/door/DoorContext";

// Door switch: in the header on wide screens, a bottom bar on phones.

export function DoorToggle() {
  const { door, setDoor } = useDoor();
  const { lang } = useLang();
  return (
    <nav
      aria-label={siteContent.ui.doorSwitch[lang]}
      className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-3 bg-back px-2 pb-[env(safe-area-inset-bottom)] shadow-[0_-1px_0_var(--border)] md:static md:flex md:gap-0.5 md:bg-transparent md:p-0 md:shadow-none"
    >
      {siteContent.doors.map((item) => (
        <button
          key={item.id}
          type="button"
          // Local --accent: the slit takes this door's color.
          data-door={item.id}
          aria-pressed={item.id === door}
          onClick={() => setDoor(item.id)}
          className="group flex min-h-(--door-bar-h) cursor-pointer flex-col items-center justify-center gap-1.5 px-1 text-[13px] text-front-muted hover:text-front focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent aria-pressed:text-front md:min-h-10 md:flex-row md:gap-2.5 md:px-3 md:text-[15px]"
        >
          <span
            aria-hidden="true"
            className="h-3.5 w-0.5 bg-accent opacity-45 transition-[opacity,width,box-shadow] duration-300 group-aria-pressed:w-0.75 group-aria-pressed:opacity-100 group-aria-pressed:shadow-[0_0_10px_1px_var(--accent)] md:h-5"
          />
          {item.name[lang]}
        </button>
      ))}
    </nav>
  );
}
