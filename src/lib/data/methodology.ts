import {
  BadgeCheck,
  ClipboardList,
  FileSearch,
  Palette,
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
 * design_taste, process, results, team_depth.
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
    name: "Design taste",
    icon: Palette,
    question: "Is the agency’s own website well designed and usable by everyone?",
    summary:
      "An agency’s own site is the one project where nobody else can be blamed for the result. We review it on desktop and mobile.",
    checks: [
      "Clear layout, hierarchy and typography",
      "Consistent styling from section to section",
      "A mobile layout that reads well, with no overlaps",
      "Original work, not a familiar template",
      "Lighthouse accessibility score: 95 or more earns full points",
    ],
    evidence: ["The agency’s website, desktop", "The agency’s website, mobile", "Google Lighthouse"],
    excluded: ["Concept work and unsolicited redesigns", "Design awards the agency paid to enter"],
  },
  {
    key: "process",
    name: "Process",
    icon: Workflow,
    question: "Does the agency explain how it plans, tests and hands over a build?",
    summary:
      "We score what the agency publishes. A full explanation earns 2 points, a passing mention 1, and nothing found 0.",
    checks: [
      "Named project stages",
      "Discovery or requirements work at the start",
      "Testing before launch",
      "Handover: code ownership, documentation or training",
      "Support after launch",
    ],
    evidence: ["Service pages", "Process pages", "About pages"],
    excluded: ["Process diagrams with no explanation", "Promises made only in a sales call"],
  },
  {
    key: "results",
    name: "Results",
    icon: TrendingUp,
    question: "Is there public proof that clients were happy and the work paid off?",
    summary:
      "Client reviews on an independent platform come first, then named clients and results the agency can put a number on.",
    checks: [
      "Clutch rating: 4.9 or more earns full points",
      "Clutch reviews: 50 or more earns full points",
      "At least four named clients",
      "Projects or case studies published on its site",
      "At least one measured client result",
    ],
    evidence: ["Clutch", "Case studies", "Client lists"],
    excluded: ["Anonymous testimonials", "Figures about the agency itself, such as client retention"],
  },
  {
    key: "team",
    name: "Team depth",
    icon: Users,
    question: "Is there an established team behind the website, and can you find it in the UAE?",
    summary:
      "Size and age show whether an agency can absorb a problem. Named people and an address show who you would be dealing with.",
    checks: [
      "Team size: 50 or more earns full points",
      "Years in business: 10 or more earns full points",
      "Design, development and testing all covered",
      "Leaders named on the agency’s site",
      "A UAE office address on the agency’s site",
    ],
    evidence: ["Clutch", "About pages", "Contact pages"],
    excluded: ["Freelancer networks presented as staff", "Team photos with no names"],
  },
];

/** From first look to published ranking. The section keeps the #verification anchor used in the footer. */
export const process: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Find",
    description:
      "An agency applies, or we find it on a public source such as Clutch. Its Clutch profile must show a base in the UAE and web development as a service.",
    icon: FileSearch,
  },
  {
    title: "Check",
    description:
      "We open its Clutch profile and its website, on desktop and mobile, and note what we find for each of the twenty checks.",
    icon: ShieldCheck,
  },
  {
    title: "Score",
    description:
      "Each check earns 0 to 2 points, in steps of a half. Most are facts or tiers. Four of the design checks are a matter of judgement.",
    icon: ClipboardList,
  },
  {
    title: "Publish and re-check",
    description:
      "The highest total ranks first. We check every agency again every 90 days, and sooner if someone sends us a correction.",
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
  { range: "9.0 to 10", label: "Exceptional", meaning: "Strong evidence on every pillar." },
  { range: "8.0 to 8.9", label: "Excellent", meaning: "Strong on most pillars, with no weak one." },
  { range: "7.0 to 7.9", label: "Strong", meaning: "Proven work, with gaps in one or two pillars." },
  { range: "6.0 to 6.9", label: "Solid", meaning: "Good work, but thinner evidence than the bands above it." },
  { range: "Below 6.0", label: "Limited", meaning: "Little public evidence on one or more pillars." },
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
      "Agencies can apply through the List your agency page, and our editors also research agencies from public sources. Either way, it goes through the same twenty checks.",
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
      "No. A score measures how strong an agency’s public evidence is, not fit. Working style, price and availability vary from project to project and cannot be checked the same way for every agency, so we leave them out rather than guess.",
  },
  {
    question: "How often do rankings change?",
    answer:
      "We check every agency again every 90 days, so positions can move when a website, a Clutch rating or a review count changes. The current scores date from December 2026.",
  },
];
