export const siteConfig = {
  name: "Web Development Agencies AE",
  tagline: "Find the Top Web Development Agencies in UAE",
  description:
    "A directory of web development agencies based in UAE, scored on design taste, process, results and team depth.",
  url: "https://www.webdevelopmentagencies.ae",
  email: "contact@webdevelopmentagencies.ae",
} as const;

/** The year shown in ranking headings ("Top … agencies in 2027"). Change it here once a year. */
export const rankingYear = 2027;

/**
 * When each legal page was last revised (YYYY-MM-DD). Shown on the page and
 * used in the sitemap, so change it here whenever the text changes.
 */
export const legalUpdated = {
  privacy: "2026-12-24",
  terms: "2026-12-24",
} as const;

/** "2026-08-01" → "1 August 2026". */
export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

type NavLink = { label: string; href: string };

export const mainNav: NavLink[] = [
  { label: "Categories", href: "/categories" },
  { label: "Agencies", href: "/agencies" },
  { label: "How We Rank", href: "/how-we-rank" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Popular Categories",
    links: [
      { label: "Web Development", href: "/categories/web-development" },
      { label: "eCommerce Development", href: "/categories/ecommerce-development" },
      { label: "Shopify Development", href: "/categories/shopify-development" },
      { label: "WordPress Development", href: "/categories/wordpress-development" },
      { label: "Arabic & Bilingual Websites", href: "/categories/arabic-website-development" },
      { label: "Web App Development", href: "/categories/web-app-development" },
    ],
  },
  {
    title: "Browse",
    links: [
      { label: "Categories", href: "/categories" },
      { label: "All Agencies", href: "/agencies" },
      { label: "Web Development Company UAE", href: "/categories/web-development" },
      { label: "Web Development Company Dubai", href: "/categories/web-development/dubai" },
      { label: "Web Development Companies in Abu Dhabi", href: "/categories/web-development/abu-dhabi" },
    ],
  },
  {
    title: "For Agencies",
    links: [
      { label: "How to Get Listed", href: "/list-your-agency" },
      { label: "Verification Process", href: "/how-we-rank#verification" },
      { label: "Submit a Correction", href: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "How We Rank", href: "/how-we-rank" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Contact Us", href: "/contact" },
      { label: "Sitemap", href: "/sitemap" },
    ],
  },
];

export const trustSignals = [
  "No pay-to-play",
  "Human-curated",
  "Ratings from Clutch",
] as const;
