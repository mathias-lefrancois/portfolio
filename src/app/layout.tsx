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
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
