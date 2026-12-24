import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, Instrument_Serif } from "next/font/google";

import "./globals.css";

import { siteConfig } from "@/lib/data/site";
import { shareImage } from "@/lib/metadata";
import { MotionProvider } from "@/components/motion-provider";
import { Navbar } from "@/components/layout/navbar";
import { buildSearchItems } from "@/lib/search-items";
import { Footer } from "@/components/layout/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/** Headings, labels and buttons. */
const display = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

/** Sparing italic accent, e.g. the highlighted words in the hero heading. */
const serif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.tagline,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "web development agencies UAE",
    "web development company UAE",
    "web development company Dubai",
    "website development Dubai",
    "web development companies in Abu Dhabi",
    "ecommerce development UAE",
    "Shopify developers Dubai",
  ],
  authors: [{ name: siteConfig.name }],
  // Fallback only, e.g. for the 404 page. Every page sets its own tags through
  // `pageMetadata`, so no page shares the home page's title or URL.
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: siteConfig.name,
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [{ url: shareImage.url, alt: shareImage.alt }],
  },
  // Let Google show full-length snippets and large image previews.
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${display.variable} ${serif.variable}`}
      // Tells Next.js to pause smooth scrolling during route changes.
      data-scroll-behavior="smooth"
    >
      <body className="min-h-dvh antialiased">
        <MotionProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
          >
            Skip to content
          </a>
          <Navbar searchItems={buildSearchItems()} />
          <main id="main" className="relative">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
