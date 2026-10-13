import type { DoorId } from "@/shared/data/types";
import { siteContent } from "@/shared/data/siteContent";

// The tab title of each address: the page's metadata on load, the door switch afterwards.
// French, like the rest of the static HTML.
export function doorTitle(id: DoorId | null): string {
  const door = siteContent.doors.find((item) => item.id === id);
  return door === undefined
    ? siteContent.meta.title
    : `${door.name.fr} · ${siteContent.profile.name}`;
}
