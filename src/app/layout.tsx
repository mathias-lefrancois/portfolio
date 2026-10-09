import type { Metadata } from "next";
import Script from "next/script";
import "@fontsource-variable/oxanium";
import "@fontsource-variable/geist-mono";
import "./globals.css";
import { LanguageProvider } from "@/shared/lang/LanguageContext";
import { LANG_INIT_SCRIPT, THEME_INIT_SCRIPT } from "@/shared/lang/initScripts";
import { Header } from "@/features/header/Header";
import { DoorProvider } from "@/shared/door/DoorContext";
import { siteContent } from "@/shared/data/siteContent";

// Root layout: providers, header and pre-paint scripts.

const { siteUrl, title, description } = siteContent.meta;

export const metadata: Metadata = {
  // Turns relative URLs (og:url) into absolute ones.
  metadataBase: new URL(siteUrl),
  title,
  description,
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
    // suppressHydrationWarning: init scripts edit <html> before hydration.
    <html suppressHydrationWarning lang="fr" className="h-full antialiased">
      <head>
        {/* Run before first paint: no wrong language or theme flash. */}
        <script dangerouslySetInnerHTML={{ __html: LANG_INIT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col">
        <LanguageProvider>
          <DoorProvider>
            <Header />
            {children}
          </DoorProvider>
        </LanguageProvider>
        {/* Cookie-free analytics. */}
        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id="9135fcbb-52aa-4a7f-8352-cf49e9f967a2"
          data-domains="mathiaslefrancois.fr"
        />
      </body>
    </html>
  );
}
