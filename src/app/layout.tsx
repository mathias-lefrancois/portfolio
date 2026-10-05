import type { Metadata } from "next";
import Script from "next/script";
import "@fontsource-variable/oxanium";
import "@fontsource-variable/geist-mono";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { LANG_INIT_SCRIPT, THEME_INIT_SCRIPT } from "@/lib/initScripts";
import { Header } from "@/components/header/Header";
import { DoorProvider } from "@/contexts/DoorContext";

// Root layout: providers, header and pre-paint scripts.

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Portfolio Mathias Lefrançois",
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
