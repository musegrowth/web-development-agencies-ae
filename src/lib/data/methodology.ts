import {
  BadgeCheck,
  ClipboardList,
  FileSearch,
  Code2,
  RefreshCw,
  Scale,
  ShieldCheck,
  AppWindow,
  Globe,
  Languages,
  ShoppingCart,
  Wrench,
  TrendingUp,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/*
 * Everything the How We Rank page says about the ranking method. The four
 * pillars match the `scores` fields in src/data/listicles.json one to one:
 * build_quality, process, results, team_depth.
 */

/** When the method page was last revised (YYYY-MM-DD). Shown on the page and used in the sitemap. */
export const methodologyUpdated = "2026-12-24";

/** Points each pillar carries out of 100. Equal weights, so the total is the average of the four scores. */
export const POINTS_PER_PILLAR = 25;

export type Pillar = {
  key: "design" | "process" | "results" | "team";
  name: string;
  icon: LucideIcon;
  question: string;
  summary: string;
  checks: string[];
  /** Where we look: short source names, shown as tags. */
  evidence: string[];
  excluded: string[];
};

export const pillars: Pillar[] = [
  {
    key: "design",
    name: "Build quality",
    icon: Code2,
    question: "Do the agency’s live websites load fast and work for everyone who uses them?",
    summary:
      "We test live client websites, not screenshots. Anyone can repeat the same checks with free tools.",
    checks: [
      "Core Web Vitals on live client sites",
      "Layout and forms on a phone",
      "Arabic pages properly mirrored, where the site is bilingual",
      "Accessibility basics: contrast, keyboard use, labels",
      "HTTPS, working redirects and indexable pages",
    ],
    evidence: ["Live client websites", "PageSpeed Insights", "Public code repositories", "App store listings", "Awwwards"],
    excluded: ["Concept work and unsolicited redesigns", "Websites that are no longer live"],
  },
  {
    key: "process",
    name: "Process",
    icon: Workflow,
    question: "Can the agency show how it plans, tests and hands over a build?",
    summary:
      "We score what case studies, proposals and references show, not what a process diagram promises.",
    checks: [
      "A stated problem, scope and platform choice",
      "Reasons given for the main technical decisions",
      "Testing across browsers and devices before launch",
      "Handover: code repository, admin access and training",
      "Support terms after launch",
    ],
    evidence: ["Case studies that show the process", "Published method pages", "Client reference calls"],
    excluded: [
      "Generic process diagrams with no project behind them",
      "Testing the agency cannot name or describe",
    ],
  },
  {
    key: "results",
    name: "Results",
    icon: TrendingUp,
    question: "Is there independent proof that the work worked for clients?",
    summary:
      "The strongest signal is evidence someone other than the agency published. Third-party ratings and measured outcomes carry the most weight.",
    checks: [
      "Rating and review volume on Clutch and similar platforms",
      "Case studies with measured outcomes",
      "Named clients that can be confirmed",
      "Awards and press from independent publications",
      "Two client references confirmed by phone",
    ],
    evidence: ["Clutch", "Client references", "Named case studies", "Awards juries", "Independent press"],
    excluded: [
      "Logo walls with no case study behind them",
      "Anonymous testimonials",
      "Awards that are paid for or entered without a jury",
    ],
  },
  {
    key: "team",
    name: "Team depth",
    icon: Users,
    question: "Can the team staff a project well, from kickoff to launch?",
    summary:
      "We check that the people who pitch are the people who deliver, and that the team covers every discipline a project needs.",
    checks: [
      "Senior developers named, with their roles",
      "Disciplines in house: front end, back end, QA, design",
      "Team size confirmed against LinkedIn",
      "Years of continuous trading",
      "Where the developers work, and how much is subcontracted",
    ],
    evidence: ["LinkedIn", "The agency’s team page", "UAE trade licence", "Reference calls"],
    excluded: [
      "Headcount that LinkedIn does not support",
      "Freelancer networks presented as staff",
    ],
  },
];

/** From first look to published ranking. The section keeps the #verification anchor used in the footer. */
export const process: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Research",
    description:
      "An agency enters review when it applies or when our editors find it through public sources such as Clutch, LinkedIn and web award sites.",
    icon: FileSearch,
  },
  {
    title: "Verify",
    description:
      "The trade licence, named clients and who built each website are checked against primary sources. At least two client references are contacted directly.",
    icon: ShieldCheck,
  },
  {
    title: "Score",
    description:
      "Each pillar is scored out of 10 from yes or no checks and small tiers, so two editors looking at the same evidence reach the same number.",
    icon: ClipboardList,
  },
  {
    title: "Publish and recheck",
    description:
      "The agency is placed in each service list it qualifies for. Scores are recalculated monthly, and every scored agency is re-verified every 90 days.",
    icon: RefreshCw,
  },
];

/** What each specialism adds to the same four pillars. Weights never change. */
export const specialisms: { name: string; icon: LucideIcon; focus: string }[] = [
  {
    name: "Company websites",
    icon: Globe,
    focus: "Page speed, search visibility, and a CMS the client’s own team can use.",
  },
  {
    name: "Arabic and bilingual websites",
    icon: Languages,
    focus: "Mirrored layouts, Arabic typography, and content written in Arabic, not machine translated.",
  },
  {
    name: "eCommerce",
    icon: ShoppingCart,
    focus: "Checkout on a phone, AED pricing with VAT, UAE payment gateways and delivery integrations.",
  },
  {
    name: "Web applications",
    icon: AppWindow,
    focus: "Security practice, automated testing, documentation and how the product has grown since launch.",
  },
  {
    name: "Maintenance and support",
    icon: Wrench,
    focus: "Agreed response times, update records, and clients who have stayed for several years.",
  },
];

/** What a total score means. Bands describe how strong the evidence is. */
export const scoreBands: { range: string; label: string; meaning: string }[] = [
  { range: "9.0 to 10", label: "Exceptional", meaning: "Strong, verified evidence on every pillar." },
  { range: "8.0 to 8.9", label: "Excellent", meaning: "Strong on most pillars, with no weak one." },
  { range: "7.0 to 7.9", label: "Strong", meaning: "Proven work, with gaps in one or two pillars." },
  { range: "6.0 to 6.9", label: "Solid", meaning: "Good work, but thinner evidence than the bands above it." },
  { range: "Below 6.0", label: "Not ranked", meaning: "Not enough verified evidence to publish yet." },
];

export const commitments: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Rankings are not for sale",
    description:
      "No agency can pay for a higher position, a place on a list or a badge. Listing is free, and there are no sponsored slots.",
    icon: Scale,
  },
  {
    title: "Same rubric for everyone",
    description:
      "Weights never change by agency, service or relationship. Every score can be traced back to the checks on this page.",
    icon: BadgeCheck,
  },
  {
    title: "Connections are disclosed",
    description:
      "If a ranked agency is connected to the people who run this directory, the connection is stated on its profile. It is scored on the same rubric with no adjustment.",
    icon: ShieldCheck,
  },
];

export const methodologyFaqs = [
  {
    question: "Can an agency pay to be listed or to rank higher?",
    answer:
      "No. Listing is free, there are no sponsored positions, and no check on this page can be unlocked by payment or a commercial relationship.",
  },
  {
    question: "Why are the four pillars weighted equally?",
    answer:
      "Each one answers a different question anyone hiring an agency needs answered, and a weak score on any of them is a risk on a project. Equal weights also mean the total is simply the average of the four scores, which anyone can check.",
  },
  {
    question: "How does an agency get included?",
    answer:
      "Agencies can apply through the List your agency page, and our editors also research agencies from public sources. Either way, the agency passes the same checks before it is scored.",
  },
  {
    question: "An agency’s details look wrong. What can I do?",
    answer:
      "Send us the evidence through the contact page. Agencies can ask for their own breakdown, and corrections are applied within 48 hours of verification.",
  },
  {
    question: "Why is an agency I know not ranked?",
    answer:
      "We may not have reviewed it yet, or its Clutch profile may show a base outside the UAE. You can suggest it through the contact page.",
  },
  {
    question: "Does a high score mean an agency is right for my project?",
    answer:
      "No. A score measures how strong an agency’s evidence is, not fit. Working style, price and availability vary from project to project and cannot be checked the same way for every agency, so we leave them out rather than guess.",
  },
  {
    question: "How often do rankings change?",
    answer:
      "Our editors review the current order when we refresh the Clutch review counts. Once scores are published, they are recalculated monthly and each scored agency is re-verified every 90 days. An agency that fails re-verification is flagged, then removed if the issue is not fixed within 30 days.",
  },
];
