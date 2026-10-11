import type { MetadataRoute } from "next";
import { siteContent } from "@/shared/data/siteContent";

// Built once into a file: a static export has no server to answer later.
export const dynamic = "force-static";

// A single page: the doors change the view, not the address.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteContent.meta.siteUrl }];
}
