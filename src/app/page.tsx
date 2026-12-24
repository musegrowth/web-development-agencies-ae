import { pageMetadata } from "@/lib/metadata";
import { faqs } from "@/lib/data/marketing";
import { rankingYear, siteConfig } from "@/lib/data/site";
import { getFeaturedListicleAgencies } from "@/lib/listicle";
import { Hero } from "@/components/sections/hero";
import { SpottedIn } from "@/components/sections/spotted-in";
import { ComparisonTable } from "@/components/sections/comparison-table";
import { TrackRecord } from "@/components/sections/track-record";
import { Steps } from "@/components/sections/steps";
import { FeaturedAgencies } from "@/components/sections/featured-agencies";
import { HiringGuide } from "@/components/sections/hiring-guide";
import { FAQ } from "@/components/sections/faq";

const listed = getFeaturedListicleAgencies(Number.MAX_SAFE_INTEGER).length;

export const metadata = pageMetadata({
  title: `Top Web Development Agencies in UAE ${rankingYear}`,
  description: `Compare the top web development agencies in UAE for ${rankingYear}. See scores, hourly rates and Clutch reviews for ${listed} teams in Dubai and Abu Dhabi. No paid places.`,
  path: "/",
  absoluteTitle: true,
});

/** "A, B, C and D" */
function listNames(names: string[]): string {
  if (names.length < 2) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

export default function HomePage() {
  const ranked = getFeaturedListicleAgencies(Number.MAX_SAFE_INTEGER);
  const top = ranked.slice(0, 5).map((agency) => {
    const city = agency.location.city || agency.location.country;
    const detail = [city, agency.scores.total !== undefined ? `${agency.scores.total.toFixed(1)}/10` : ""].filter(Boolean).join(", ");
    return detail ? `${agency.name} (${detail})` : agency.name;
  });

  // The first answer is built from the live ranking, so it never goes stale.
  const homeFaqs = [
    ...(top.length
      ? [
          {
            question: `Which are the top web development agencies in UAE?`,
            answer: `Our ${rankingYear} ranking is led by ${listNames(top)}. Each total is the average of four scores out of 10: design taste, process, results and team depth. The comparison table on this page shows every score for all ${ranked.length} agencies. The scores measure published evidence, so also check that an agency has built something like your project.`,
          },
        ]
      : []),
    ...faqs,
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        name: siteConfig.name,
        // Google picks the site name shown above the URL in search results from this.
        alternateName: "webdevelopmentagencies",
        url: siteConfig.url,
        description: siteConfig.description,
        publisher: { "@id": `${siteConfig.url}/#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
        logo: `${siteConfig.url}/apple-icon`,
      },
      {
        "@type": "ItemList",
        name: `Top Web Development Agencies in UAE ${rankingYear}`,
        numberOfItems: ranked.length,
        itemListElement: ranked.map((agency) => ({
          "@type": "ListItem",
          position: agency.rank,
          name: agency.name,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: homeFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <FeaturedAgencies />
      <ComparisonTable />
      <TrackRecord />
      <SpottedIn />
      <Steps />
      <HiringGuide />
      <FAQ items={homeFaqs} />
    </>
  );
}
