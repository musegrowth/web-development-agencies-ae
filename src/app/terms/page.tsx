import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/layout/page-header";
import { LegalContent, type LegalSection } from "@/components/legal-content";
import { formatDate, legalUpdated, siteConfig } from "@/lib/data/site";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "The terms governing use of the Web Development Agencies AE directory by companies hiring web development agencies and by listed agencies.",
  path: "/terms",
  noindex: true,
});

const sections: LegalSection[] = [
  {
    heading: "Agreement",
    body: [
      `These terms govern your use of ${siteConfig.name} (the "Service"). By using the site, submitting a brief, sending a message, or applying for a listing, you accept them on behalf of yourself and the organisation you represent.`,
    ],
  },
  {
    heading: "What the Service is",
    body: [
      "We publish an editorially curated directory of web development agencies in the UAE and route project briefs from buyers to the agencies they approve. We are not a party to any engagement between a buyer and an agency, and we do not act as agent, broker, or guarantor for either side.",
      "The Service is free. Buyers pay nothing to browse, compare, or submit briefs, and agencies pay nothing to apply or be listed. There are no paid plans.",
      "Rankings follow the order explained on our How We Rank page and use information from public sources and from agencies. They are not a warranty of performance.",
    ],
  },
  {
    heading: "Buyer obligations",
    body: [
      "Briefs must be genuine and submitted with authority to hire an agency or to run a selection process. You agree not to use the Service to harvest agency contact details for resale, marketing, or competitive intelligence.",
    ],
  },
  {
    heading: "Agency obligations",
    body: [
      "Listed agencies warrant that all submitted information is accurate, that the case studies they show are their own work, and that they hold the client relationships and credentials they claim. Misrepresentation results in removal.",
    ],
    list: [
      "Keep profile information current and correct within 30 days of any material change.",
      "Cooperate with re-verification on the rolling 90-day cycle.",
      "Never state or imply that your ranking position was bought or arranged.",
    ],
  },
  {
    heading: "Ranking independence",
    body: [
      "Ranking position is not for sale, and there are no sponsored placements. Any attempt to obtain preferential placement through payment, pressure, or inducement is grounds for permanent removal.",
    ],
  },
  {
    heading: "Intellectual property",
    body: [
      "The directory, its rankings, methodology, and interface are our intellectual property. Agency names, logos, and case study content remain the property of their owners and are displayed under licence granted at listing.",
      "You may cite our rankings with attribution and a link. You may not reproduce the directory in bulk or use it to train a competing dataset.",
    ],
  },
  {
    heading: "Disclaimers and liability",
    body: [
      "The Service is provided as-is. We verify diligently but do not guarantee the outcome of any engagement you enter into with a listed agency.",
      "Because the Service is free, our aggregate liability to you is limited, to the maximum extent permitted by law, to one hundred US dollars. Nothing here excludes liability for fraud or for death or personal injury caused by negligence.",
    ],
  },
  {
    heading: "Removal and suspension",
    body: [
      "You can stop using the Service at any time, and an agency can ask for its listing to be removed at any time. We may remove a listing or decline a brief where we reasonably believe these terms have been breached, and we will explain the reason in writing.",
    ],
  },
  {
    heading: "Governing law and contact",
    body: [
      "These terms are governed by the laws of the State of Delaware, without regard to conflict of law principles, and the parties submit to the exclusive jurisdiction of its courts.",
      `Questions about these terms: ${siteConfig.email}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHeader
        title="Terms of service"
        description="The rules that govern the directory, for the teams using it and the agencies listed in it."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms" }]}
      />
      <LegalContent sections={sections} updated={formatDate(legalUpdated.terms)} />
    </>
  );
}
