import { rankingYear } from "@/lib/data/site";
import { ClipboardCheck, FileSearch, Send, type LucideIcon } from "lucide-react";

type Step = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  detail: string[];
};

export const steps: Step[] = [
  {
    number: "01",
    title: "Pick a service",
    description:
      "Open the page that matches your project, such as web development, Shopify or web apps.",
    icon: FileSearch,
    detail: ["14 web development services", "Filters for team size and location"],
  },
  {
    number: "02",
    title: "Compare the scores",
    description:
      "See each agency’s score for design taste, process, results and team depth, then open its profile for rates and team size.",
    icon: ClipboardCheck,
    detail: ["Four scores out of 10, plus a total", "Clutch ratings on every profile"],
  },
  {
    number: "03",
    title: "Contact agencies directly",
    description:
      "Reach out to the two or three that fit best. We take no fee from you or from the agencies.",
    icon: Send,
    detail: ["No sign-up needed", "No referral fees"],
  },
];

type HiringGuideTopic = {
  id: string;
  title: string;
  body: string;
  /** Optional side-by-side comparison, e.g. website vs web app. */
  compare?: { label: string; summary: string; items: string[] }[];
  question: string;
};

export const hiringGuide: HiringGuideTopic[] = [
  {
    id: "website-or-app",
    title: "Decide whether you need a website or a web app",
    body: "They need different teams, budgets and contracts. A company website is mostly content on a CMS, so a fixed price works well. A booking system or customer portal has custom logic that will change as people use it, so expect a longer build and a more flexible contract.",
    compare: [
      {
        label: "Website",
        summary: "People read it",
        items: [
          "Company, property and campaign sites",
          "WordPress, Webflow or Shopify",
          "Usually a fixed price",
          "Your marketing team edits it",
        ],
      },
      {
        label: "Web app",
        summary: "People work in it",
        items: [
          "Portals, booking systems, dashboards",
          "Laravel, Django, Node.js or React",
          "Often time and material",
          "Developers keep improving it",
        ],
      },
    ],
    question:
      "Which platform would you build this on, why, and what would it take for us to move away from it in three years?",
  },
  {
    id: "arabic",
    title: "Plan the Arabic version from the first week",
    body: "Arabic reads right to left, so menus, forms, sliders and icons have to be mirrored, and Arabic text needs its own font sizes and line spacing. Adding it after launch means revisiting every template. Open the Arabic version of a live client site before you sign.",
    question:
      "Can you show me a live bilingual site you built, and who on your team checks the Arabic version?",
  },
  {
    id: "payments",
    title: "Settle payments, VAT and hosting early",
    body: "An online store in UAE needs AED prices, 5% VAT on invoices and a payment gateway that will approve your trade licence. Gateway approval can take longer than the integration itself, so apply while the site is being built. If your data has to stay in the country, say so before the agency chooses a host.",
    question:
      "Which UAE payment gateways have you integrated, and where will our site and customer data be hosted?",
  },
  {
    id: "team",
    title: "Find out where the developers are",
    body: "Many Dubai agencies keep sales and project management in the city and build in another country. That can work well and lowers the rate, but it affects working hours, meetings and who you call when something breaks. Ask for names, roles and locations.",
    question:
      "Who will write the code, where do they work, and will any of it be subcontracted?",
  },
  {
    id: "ownership",
    title: "Put code ownership and support in writing",
    body: "The contract should say that you own the code, the design files and the content once you have paid. Register the .ae domain, hosting and analytics accounts in your company’s name, not the agency’s. Then agree what support costs after launch and how fast the agency responds.",
    question:
      "When do we get the code repository and admin access, and what does support cost after launch?",
  },
];

/** Home page FAQs. The home page puts a "top agencies" answer, built from the live ranking, first. */
export const faqs = [
  {
    question: `How do you rank web development agencies in UAE for ${rankingYear}?`,
    answer:
      "Each agency gets a score out of 10 on four equally weighted pillars. Design taste is a review of the agency’s own website on desktop and mobile, plus an automated accessibility test. Process looks at whether it explains how it plans, tests, hands over and supports a build. Results covers its Clutch rating, review volume, named clients and measured outcomes. Team depth covers size, years in business, in-house disciplines, named leaders and its UAE address. The total is the average, and the highest total ranks first.",
  },
  {
    question: "How much does a web development company in UAE charge?",
    answer:
      "Among the agencies listed here, Clutch shows hourly rates from $25 to $49 for Shakuro, Lumitech, CodeFulcrum, Digital Gravity and OrientMCT, $50 to $99 for Musemind, Blink22, Projecx, Digitance Pro and MMB Technology, $100 to $149 for Blue Beetle and $150 to $199 for Tequila. Minimum projects run from $1,000 at Digital Gravity, Projecx and Digitance Pro to $25,000 at Blink22. For a whole project, Blue Beetle publishes a range: most of its websites cost between AED 60,000 and AED 150,000.",
  },
  {
    question: "What does a web development agency do?",
    answer:
      "It plans, builds and launches websites, online stores and web apps. The work covers choosing a platform, coding the front end, setting up the CMS or database, connecting payments and other systems, testing and going live. Most agencies also offer maintenance afterwards. Some, such as Blue Beetle and Tequila, design the site as well, so you do not need a separate design studio.",
  },
  {
    question: "How do I choose a web development company in UAE?",
    answer:
      "Shortlist three agencies that have built something of your size on the platform you want. Open their live client sites on a phone, run one through Google’s PageSpeed Insights and try the Arabic version if you need one. On Clutch, look at the number of reviews as well as the rating, because 4.9 from 50 reviews tells you more than 5.0 from 5. Then ask each agency who will write the code and who owns it at the end.",
  },
  {
    question: "Should I hire an agency in UAE or outsource the build abroad?",
    answer:
      "A local team can meet you in person, works your hours and is likely to know local payment gateways, VAT invoicing and Arabic layouts. An overseas team may cost less, but you manage it at a distance. Many agencies sit in between: CodeFulcrum has offices in UAE and Pakistan, and Blink22 has locations in Dubai, Alexandria and Doha. Ask where your developers will sit before comparing rates.",
  },
  {
    question: "Is this directory free to use?",
    answer:
      "Yes. Every list and agency profile is open to read, with no sign-up and no paywall. Agencies are not charged for a listing either.",
  },
  {
    question: "Can an agency pay to rank higher?",
    answer: "No. There are no sponsored positions and no paid placements anywhere in the directory.",
  },
  {
    question: "How do web development agencies get listed?",
    answer:
      "Agencies apply through our List your agency page, and we also add agencies we find on public sources such as Clutch. An applicant should have a UAE trade licence, live websites we can open and clients we can contact.",
  },
  {
    question: "How is this different from Clutch?",
    answer:
      "Clutch covers thousands of companies worldwide, includes firms that only serve UAE from abroad and sells sponsored positions. We list only agencies based in UAE, score each one on four pillars and sell nothing. Clutch’s rating and review count are part of the results score, so open the agency’s Clutch page to read the reviews themselves.",
  },
];
