import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/layout/page-header";
import { LegalContent, type LegalSection } from "@/components/legal-content";
import { formatDate, legalUpdated, siteConfig } from "@/lib/data/site";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Web Development Agencies AE collects, uses, stores, and shares personal data, written in plain language for buyers, agencies, and legal teams.",
  path: "/privacy",
  noindex: true,
});

const sections: LegalSection[] = [
  {
    heading: "What we collect",
    body: [
      "We collect only what you send us through the site, plus the basic technical data any website needs to run. There are no accounts, no logins, and no payments.",
    ],
    list: [
      "Messages: your name, email, topic, and message when you use the contact form.",
      "Project briefs: your name, email, company, role, the service you need, budget range, timeline, NDA preference, and project description.",
      "Newsletter sign-ups: your email address.",
      "Agency information: business details, case studies, and client references that agencies supply during verification, plus public details such as their website, location, team size, and published ratings.",
      "Technical data: our hosting provider records standard request data, such as IP address, browser type, and the page requested, to keep the site secure and working.",
    ],
  },
  {
    heading: "Cookies and tracking",
    body: [
      "The site sets no cookies and runs no analytics or advertising trackers. Search and filters on agency pages run in your browser and are not sent to us.",
    ],
  },
  {
    heading: "How we use it",
    body: [
      "We use what you send us to reply to you, match your project brief to suitable agencies, and send the newsletter you signed up for. Agency information is used to verify listings and publish profiles and rankings.",
      "We do not sell personal data. We do not share your contact details with any agency until you approve a shortlist, and we do not buy data about you from data brokers.",
    ],
  },
  {
    heading: "Who we share it with",
    body: [
      "Personal data reaches three categories of recipient, and no others.",
    ],
    list: [
      "Agencies you explicitly approve on a shortlist, and only the details they need to respond.",
      "Service providers that run the site for us: Cloudflare (hosting) and Resend (email delivery). They process data only on our instructions.",
      "Authorities, where a valid legal order compels disclosure. We tell you unless the law prohibits it.",
    ],
  },
  {
    heading: "Links to other sites",
    body: [
      "Agency profiles link to agency websites, Clutch, LinkedIn, and similar platforms, and ranking pages offer an Open in ChatGPT button. Those sites have their own privacy policies, and nothing is sent to them unless you click through.",
    ],
  },
  {
    heading: "Retention",
    body: [
      "Messages and project briefs are kept for up to 24 months so we can follow up and check how well our matches worked, then deleted. Newsletter addresses are kept until you unsubscribe.",
      "Verification evidence supplied by agencies is kept for the life of the listing plus 24 months, because ranking decisions must remain auditable.",
    ],
  },
  {
    heading: "Your rights",
    body: [
      "Wherever you are located, you can ask us to show, correct, export, or delete the personal data we hold about you, or to stop using it. Requests are answered within 30 days.",
      `To make a request or to unsubscribe from the newsletter, email ${siteConfig.email} from the address you used with us. We may ask one question to confirm it is you before deleting anything.`,
    ],
  },
  {
    heading: "Security",
    body: [
      "The site is served only over HTTPS, so what you send is encrypted in transit. Submissions arrive in an inbox that only our editorial team can access.",
    ],
  },
  {
    heading: "International transfers",
    body: [
      "Cloudflare serves the site from data centres around the world, and Resend may process email in the United States. Your data may therefore be processed outside the UAE. Where data leaves the EEA or the UK, these providers rely on Standard Contractual Clauses.",
    ],
  },
  {
    heading: "Changes and contact",
    body: [
      "When this policy changes, we update it on this page and change the date at the top.",
      `Questions, complaints, or data requests: ${siteConfig.email}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        title="Privacy policy"
        description="What we collect, why we collect it, who sees it, and how long we keep it."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy" }]}
      />
      <LegalContent sections={sections} updated={formatDate(legalUpdated.privacy)} />
    </>
  );
}
