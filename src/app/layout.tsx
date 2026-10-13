import type { Metadata, Viewport } from "next";
import Script from "next/script";
// Plex Sans is variable (every weight in one file); Plex Mono only comes per weight.
import "@fontsource-variable/ibm-plex-sans";
import "@fontsource/ibm-plex-mono/400.css";
import "@/app/globals.css";
import { LanguageProvider } from "@/shared/lang/LanguageContext";
import { LANG_INIT_SCRIPT } from "@/shared/lang/initScripts";
import { siteContent } from "@/shared/data/siteContent";

// Root layout: providers and pre-paint scripts.

const { siteUrl, title, description, jobTitle } = siteContent.meta;

// Tells search engines who the site is about, and links it to the same person's profiles.
const PERSON = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteContent.profile.name,
  url: siteUrl,
  jobTitle,
  sameAs: [siteContent.contact.githubUrl, siteContent.contact.linkedinUrl],
};

// Cover: the page runs under the iPhone's rounded corners and home indicator,
// so env(safe-area-inset-*) has real values and the bottom door bar can stay clear of them.
export const viewport: Viewport = {
  viewportFit: "cover",
};

export const metadata: Metadata = {
  // Turns relative URLs (og:url) into absolute ones.
  metadataBase: new URL(siteUrl),
  title,
  description,
  // One address for the page, whatever the variant it was reached through.
  alternates: { canonical: "/" },
  // A large card: the preview image (opengraph-image.png) is the point.
  twitter: { card: "summary_large_image" },
  // Link previews (LinkedIn, messaging apps).
  openGraph: {
    title,
    description,
    url: "/",
    siteName: siteContent.profile.name,
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the init script edits <html> before hydration.
    <html suppressHydrationWarning lang="fr" className="h-full antialiased">
      <head>
        {/* Run before first paint: no wrong language flash. */}
        <script dangerouslySetInnerHTML={{ __html: LANG_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col">
        {/* Structured data; "<" escaped so no string can close the script. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(PERSON).replace(/</g, "\\u003c"),
          }}
        />
        <LanguageProvider>{children}</LanguageProvider>
        {/* Cookie-free analytics. */}
        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id="9135fcbb-52aa-4a7f-8352-cf49e9f967a2"
          data-domains="mathiaslefrancois.fr"
          // The opt-out the legal notice offers: visitors who ask not to be tracked are not counted.
          data-do-not-track="true"
        />
      </body>
    </html>
  );
}
