import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageContext";
import { ScrollFX } from "@/components/portfolio/ScrollFX";
import { Analytics } from "@vercel/analytics/react";
import { person, siteUrl } from "@/lib/data";
import { JsonLdString, personJsonLd, seo } from "@/lib/seo";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"], display: "swap" });
export const viewport: Viewport = {
  themeColor: "#252525",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: seo.title, template: "%s | Jan Eggenberger" },
  description: seo.description,
  keywords: seo.keywords,
  applicationName: person.name,
  authors: [{ name: person.name, url: siteUrl }],
  creator: person.name,
  publisher: person.name,
  category: "technology",
  alternates: { canonical: "/" },
  // Search Console: set GOOGLE_SITE_VERIFICATION to the token of the HTML-tag method
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  formatDetection: { telephone: false, address: false, email: false },
  openGraph: {
    title: seo.title,
    description: seo.description,
    url: siteUrl,
    siteName: person.name,
    locale: "de_CH",
    alternateLocale: ["en_US"],
    type: "profile",
    firstName: "Jan",
    lastName: "Eggenberger",
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de-CH" className={archivo.variable}>
      <body className="bg-ink text-cream antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JsonLdString(personJsonLd()) }}
        />
        <LanguageProvider>
          <ScrollFX />
          {children}
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
