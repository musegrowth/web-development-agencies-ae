import checkPoints from "@/data/checks.json";
import { getListicle } from "@/lib/listicle";
import type { AgencyScores } from "@/lib/listicle/types";

/*
 * The scoring method shown on /how-we-rank.
 *
 * Points per check live in src/data/checks.json, one row per agency, in the
 * same order as `checks` below. The four pillar scores in listicles.json must
 * equal the sum of those points: `checkedAgencies` throws if they drift apart,
 * so a wrong number fails the build instead of reaching the page.
 */

/** When the scores or the method last changed (YYYY-MM-DD). Shown on the page and used in the sitemap. */
export const methodologyUpdated = "2026-12-24";

type PointsKey = "design_taste" | "process" | "results" | "team_depth";

export type Check = {
  name: string;
  /** What earns the full 2 points. */
  full: string;
  /** What we found for the example agency. */
  example: string;
};

export type Pillar = {
  key: PointsKey;
  score: keyof AgencyScores;
  name: string;
  checks: Check[];
};

/** The agency whose score is worked through on the page. Its notes are the `example` fields. */
export const EXAMPLE_SLUG = "blue-beetle";

export const pillars: Pillar[] = [
  {
    key: "design_taste",
    score: "design",
    name: "Design taste",
    checks: [
      {
        name: "Layout",
        full: "You can tell what matters on the homepage at a glance",
        example: "Clear headings and buttons, but the menu hides behind an icon even on a desktop",
      },
      {
        name: "Consistency",
        full: "Type, spacing and buttons follow the same rules all the way down",
        example: "Colours and buttons repeat well; paragraph sizes vary",
      },
      {
        name: "Phone version",
        full: "Reads well on a phone, with nothing overlapping or cut off",
        example: "Everything fits, though some text is small",
      },
      {
        name: "Originality",
        full: "Doesn’t look like a theme you have seen before",
        example: "Its own colour style and real client work, around a familiar grid of service icons",
      },
      {
        name: "Accessibility",
        full: "95 or more in Google Lighthouse. 90 earns 1.5 and 85 earns 1",
        example: "Lighthouse score of 93",
      },
    ],
  },
  {
    key: "process",
    score: "process",
    name: "Process",
    checks: [
      {
        name: "Stages",
        full: "The site names the stages of a project and explains them",
        example: "Six named phases, each ending with the client’s sign-off",
      },
      {
        name: "Discovery",
        full: "Explains how it works out what you need before designing",
        example: "A Discover phase, which starts with a call",
      },
      {
        name: "Testing",
        full: "Says what gets tested before launch",
        example: "Says every integration is tested before launch",
      },
      {
        name: "Handover",
        full: "Says who owns the code, or what documents and training you get",
        example: "Not found on the pages we read",
      },
      {
        name: "Support",
        full: "Describes what happens after launch",
        example: "Maintenance plans of 1 to 16 development hours a month",
      },
    ],
  },
  {
    key: "results",
    score: "results",
    name: "Results",
    checks: [
      {
        name: "Clutch rating",
        full: "4.9 or higher. No rating earns 0",
        example: "4.9",
      },
      {
        name: "Clutch reviews",
        full: "50 or more. 25 earns 1.5, 10 earns 1, and fewer earns half a point",
        example: "11 reviews",
      },
      {
        name: "Named clients",
        full: "At least four",
        example: "Rove Hotels, Select Group, Ali & Sons, Biz Group and others",
      },
      {
        name: "Published work",
        full: "Projects or case studies on its own site",
        example: "A portfolio with a page for each project",
      },
      {
        name: "Measured result",
        full: "A number tied to a named client or project. Retention rates and other figures about the agency don’t count",
        example: "Biz Group’s commercial director says a HubSpot setup saves the team 20 hours a month",
      },
    ],
  },
  {
    key: "team_depth",
    score: "team",
    name: "Team depth",
    checks: [
      {
        name: "Team size",
        full: "50 people or more. 10 earns 1",
        example: "A team of 12",
      },
      {
        name: "Years in business",
        full: "Ten or more. Five earns 1.5",
        example: "Founded in 2004",
      },
      {
        name: "Skills",
        full: "Design, development and testing are all covered",
        example: "Designers and developers on the team page, but no testers",
      },
      {
        name: "Named leaders",
        full: "You can see who runs the company",
        example: "Founder, technical director and design director, all named",
      },
      {
        name: "UAE address",
        full: "A street address in UAE on its own site. Only a city earns 1",
        example: "“Dubai, United Arab Emirates”. The team works remotely",
      },
    ],
  },
];

const points = checkPoints as Record<string, Record<PointsKey, number[]>>;

/** Ranked agencies with their points per check, verified against the published scores. */
export function checkedAgencies() {
  const agencies = getListicle("web-development")?.agencies ?? [];
  return agencies.map((agency) => {
    const row = points[agency.slug];
    if (!row) throw new Error(`checks.json has no points for ${agency.slug}`);
    for (const pillar of pillars) {
      const sum = row[pillar.key].reduce((total, value) => total + value, 0);
      if (row[pillar.key].length !== pillar.checks.length || sum !== agency.scores[pillar.score]) {
        throw new Error(`${agency.slug} ${pillar.key}: checks add up to ${sum}, listicles.json says ${agency.scores[pillar.score]}`);
      }
    }
    return { agency, points: row };
  });
}
