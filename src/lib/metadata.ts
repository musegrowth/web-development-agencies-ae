import type { Metadata } from "next";

import { siteConfig } from "@/lib/data/site";

/** The site-wide share image, drawn by `src/app/opengraph-image.tsx`. */
export const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name}: ${siteConfig.tagline}`,
} as const;

/**
 * Title, description, canonical and social tags for one page. Every page needs
 * its own Open Graph and Twitter tags: Next.js copies the root layout's tags to
 * any page that leaves them out, so shares would show the home page instead.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  noindex = false,
}: {
  /** Page title. The " | site name" suffix is added unless `absoluteTitle`. */
  title: string;
  description: string;
  /** Route path, e.g. "/agencies/musemind". Resolved against the site URL. */
  path: string;
  absoluteTitle?: boolean;
  /** Keep the page out of search results; its links are still followed. */
  noindex?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: siteConfig.name,
      url: path,
      title: fullTitle,
      description,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ url: shareImage.url, alt: shareImage.alt }],
    },
  };
}
