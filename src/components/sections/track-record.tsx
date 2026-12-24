import { getListicle } from "@/lib/listicle";
import type { ListicleAgency } from "@/lib/listicle/types";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import {
  TrackRecordChart,
  type ChartGroup,
  type ChartSeries,
} from "@/components/sections/track-record-chart";

const RANKING_SLUG = "web-development";

/**
 * One colour per measure, in fixed order. The
 * gold is under 3:1 on white, so the exact figures are also given in the hover panel and in the table under the chart.
 */
const series: ChartSeries[] = [
  { key: "rating", label: "Clutch rating", color: "#0b4f43" },
  { key: "reviews", label: "Clutch reviews", color: "#5b9fb8" },
  { key: "team", label: "Team size", color: "#d4a03a" },
  { key: "years", label: "Years in business", color: "#a4483a" },
];

/** "50 - 249" → 50, "120+" → 120: the lowest headcount the agency lists. */
function minimumTeam(teamSize: string): number | undefined {
  const match = teamSize.replace(/,/g, "").match(/\d+/);
  return match ? Number(match[0]) : undefined;
}

function readFacts(agency: ListicleAgency, year: number) {
  const { rating, reviews, founded, ratingSource } = agency;
  const team = minimumTeam(agency.teamSize);
  if (!rating || !reviews || !team || !founded || ratingSource !== "Clutch") return null;
  return { agency, rating, reviews, team, years: year - founded };
}

/** "A", "A and B", "A, B and C" */
function joinNames(names: string[]) {
  if (names.length < 2) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

export function TrackRecord() {
  const agencies = [...(getListicle(RANKING_SLUG)?.agencies ?? [])].sort((a, b) => a.rank - b.rank);
  const year = new Date().getFullYear();
  const facts = agencies.flatMap((agency) => readFacts(agency, year) ?? []);
  if (facts.length < 2) return null;

  const top = {
    reviews: Math.max(...facts.map((f) => f.reviews)),
    team: Math.max(...facts.map((f) => f.team)),
    years: Math.max(...facts.map((f) => f.years)),
  };

  const groups: ChartGroup[] = facts.map((f) => ({
    slug: f.agency.slug,
    name: f.agency.name,
    href: f.agency.profileHref,
    values: {
      // Ratings are out of 5, so doubling puts them on the same 0 to 10 axis.
      rating: { height: f.rating * 2, text: `${f.rating.toFixed(1)} / 5` },
      reviews: { height: (f.reviews / top.reviews) * 10, text: String(f.reviews) },
      team: { height: (f.team / top.team) * 10, text: f.agency.teamSize },
      years: { height: (f.years / top.years) * 10, text: String(f.years) },
    },
  }));

  const charted = new Set(groups.map((group) => group.slug));
  const missing = agencies.filter((agency) => !charted.has(agency.slug)).map((a) => a.name);

  return (
    <Section
      id="track-record"
      aria-labelledby="track-record-heading"
      className="z-[1] pb-0 sm:pb-0 lg:pb-0"
    >
      <Container size="wide">
        <Reveal className="rounded-2xl border border-border bg-elevated p-5 shadow-card sm:p-8 lg:p-12">
          <SectionHeading
            align="left"
            title={<span id="track-record-heading">Agency track records at a glance</span>}
            description="Four public facts about each agency, on one scale from 0 to 10. A taller bar means a higher rating, more client reviews, a larger team or more years in business."
          />
          <TrackRecordChart series={series} groups={groups} />
          <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted-foreground">
            Clutch ratings are doubled to fit the scale. For the other three, the highest agency
            shown is set to 10. Team size uses the lowest number each agency lists.
            {missing.length > 0
              ? ` ${joinNames(missing)} ${missing.length === 1 ? "is" : "are"} not shown because we do not have all four facts yet.`
              : null}
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}
