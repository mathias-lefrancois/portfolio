import type { Metadata } from "next";
import Script from "next/script";
import "@fontsource-variable/oxanium";
import "@fontsource-variable/geist-mono";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Portfolio Mathias Lefrancois",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html suppressHydrationWarning lang="fr" className="h-full antialiased">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'document.documentElement.classList.add("lang-pending"); setTimeout(() => document.documentElement.classList.remove("lang-pending"), 3000)',
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <LanguageProvider>{children}</LanguageProvider>
        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id="9135fcbb-52aa-4a7f-8352-cf49e9f967a2"
          data-domains="mathiaslefrancois.fr"
        />
      </body>
    </html>
  );
}
