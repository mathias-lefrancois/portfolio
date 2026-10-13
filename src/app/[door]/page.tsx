import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteContent } from "@/shared/data/siteContent";
import { Site } from "@/app/Site";
import { doorTitle } from "@/shared/door/doorTitle";

// One page per door, built at export, so its content is in the HTML for search engines.

// Only these three: any other address is the 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return siteContent.doors.map((door) => ({ door: door.id }));
}

function findDoor(id: string) {
  return siteContent.doors.find((door) => door.id === id);
}

// French, like the rest of the static HTML.
export async function generateMetadata({
  params,
}: PageProps<"/[door]">): Promise<Metadata> {
  const door = findDoor((await params).door);
  if (door === undefined) {
    return {};
  }
  const title = doorTitle(door.id);
  const description = door.lede.fr;
  return {
    title,
    description,
    alternates: { canonical: `/${door.id}` },
    openGraph: { title, description, url: `/${door.id}` },
  };
}

export default async function DoorPage({ params }: PageProps<"/[door]">) {
  const door = findDoor((await params).door);
  if (door === undefined) {
    notFound();
  }
  return <Site door={door.id} />;
}
