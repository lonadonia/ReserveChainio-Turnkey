import type { Metadata, Viewport } from "next";

import { PrelaunchBanner } from "@/components/layout/PrelaunchBanner";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { InteractionLayer } from "@/components/system/InteractionLayer";
import {
  DEFAULT_METADATA,
  buildWebsiteStructuredData,
} from "@/lib/seo";

import { fontVariables } from "./fonts";
import "./globals.css";
import "./reference-refresh.css";

export const metadata: Metadata = {
  ...DEFAULT_METADATA,
  icons: {
    icon: [
      { url: "/images/brand/favicon-16x16.png", sizes: "16x16" },
      { url: "/images/brand/favicon-32x32.png", sizes: "32x32" },
      { url: "/images/brand/favicon.ico" },
    ],
    apple: "/images/brand/apple-touch-icon-180x180.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#05090d",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const structuredData = buildWebsiteStructuredData();

  return (
    <html lang="en" className={fontVariables}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <PrelaunchBanner />
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <InteractionLayer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
