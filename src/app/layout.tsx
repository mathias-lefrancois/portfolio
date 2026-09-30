import type { Metadata } from "next";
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
      </body>
    </html>
  );
}
