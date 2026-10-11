import type { MetadataRoute } from "next";
import { siteContent } from "@/shared/data/siteContent";

// Built once into a file: a static export has no server to answer later.
export const dynamic = "force-static";

// Everything may be crawled; the sitemap says where the page is.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteContent.meta.siteUrl}/sitemap.xml`,
  };
}
