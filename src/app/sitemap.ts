import type { MetadataRoute } from "next";
import { siteContent } from "@/shared/data/siteContent";

// Built once into a file: a static export has no server to answer later.
export const dynamic = "force-static";

// The gate, then each door's own address.
export default function sitemap(): MetadataRoute.Sitemap {
  const { siteUrl } = siteContent.meta;
  return [
    { url: siteUrl },
    ...siteContent.doors.map((door) => ({ url: `${siteUrl}/${door.id}` })),
  ];
}
