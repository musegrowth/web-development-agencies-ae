import Link from "next/link";

import { cn } from "@/lib/utils";
import { getListicle } from "@/lib/listicle";
import type { AgencyScores, ListicleAgency } from "@/lib/listicle/types";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { AgencyLogo } from "@/components/listicle/agency-card";

const RANKING_SLUG = "web-development";

/** Score columns, in display order. Shown once at least one agency has a total score. */
const scoreColumns: { key: keyof AgencyScores; label: string }[] = [
  { key: "total", label: "Total" },
  { key: "design", label: "Design taste" },
  { key: "process", label: "Process" },
  { key: "results", label: "Results" },
  { key: "team", label: "Team depth" },
];

function ScorePill({ value, strong }: { value?: number; strong?: boolean }) {
  if (value === undefined) {
    return <span className="text-sm text-muted-foreground">Not scored</span>;
  }
  return (
    <span
      className={cn(
        "inline-flex items-baseline gap-0.5 rounded-full px-2.5 py-1 font-mono text-sm font-semibold tabular-nums",
        strong
          ? "bg-accent text-accent-foreground"
          : "text-foreground",
      )}
    >
      {value.toFixed(1)}
      <span className="text-xs font-normal opacity-70">/10</span>
    </span>
  );
}

export function ComparisonTable() {
  const ranking = getListicle(RANKING_SLUG);
  const agencies = [...(ranking?.agencies ?? [])].sort((a, b) => a.rank - b.rank);
  if (!ranking || agencies.length === 0) return null;
  // Until editorial scores are on file, the table compares the public facts instead.
  const scored = agencies.some((agency) => agency.scores.total !== undefined);
  const facts: { label: string; value: (agency: ListicleAgency) => string }[] = [
    { label: "Clutch rating", value: (a) => (a.rating !== undefined ? `${a.rating.toFixed(1)} / 5` : "") },
    { label: "Reviews", value: (a) => (a.reviews ? String(a.reviews) : "") },
    { label: "Hourly rate", value: (a) => a.hourlyRate ?? "" },
    { label: "Min. project", value: (a) => a.minProject ?? "" },
    { label: "Team size", value: (a) => a.teamSize },
  ];

  return (
    <Section id="compare" aria-labelledby="compare-heading" className="bg-background pb-0 pt-8 sm:pb-0 sm:pt-12 lg:pb-0 lg:pt-12">
      <Container size="wide">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            title={<span id="compare-heading">UAE web development agencies, compared</span>}
            description={
              scored
                ? "Each agency is scored out of 10 on design taste, process, results and team depth. The total is the average of the four. Select an agency to open its full profile."
                : "Ratings, rates and team sizes as shown on Clutch in December 2026, in US dollars. Select an agency to open its full profile."
            }
          />
        </div>

        <Reveal className="mt-10">
          <div className="overflow-hidden rounded-2xl border border-border bg-elevated shadow-card">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[64rem] border-collapse text-left text-sm">
                <caption className="sr-only">
                  Top {agencies.length} UAE web development agencies compared by pricing model and{" "}
                  {scored ? "editorial scores" : "Clutch rating, rates and team size"}
                </caption>
                <thead>
                  <tr className="border-b border-border bg-surface text-overline font-semibold uppercase text-muted-foreground">
                    <th scope="col" className="w-12 py-3.5 pl-3 pr-1 sm:w-16 sm:pl-6 sm:pr-4">Rank</th>
                    <th scope="col" className="min-w-44 px-2 py-3.5 sm:min-w-52 sm:px-4">Agency</th>
                    {(scored ? scoreColumns : facts).map((column) => (
                      <th key={column.label} scope="col" className="px-4 py-3.5 last:pr-5 sm:last:pr-6">
                        {column.label}
                      </th>
                    ))}
                    <th scope="col" className="min-w-40 px-4 py-3.5">Based in</th>
                    <th scope="col" className="min-w-44 px-4 py-3.5">Pricing model</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {agencies.map((agency) => (
                    <tr
                      key={agency.slug}
                      className="transition-colors duration-150 hover:bg-surface/70"
                    >
                      <td className="py-4 pl-3 pr-1 sm:pl-6 sm:pr-4">
                        <span className="grid size-8 place-items-center rounded-full bg-surface font-display text-sm font-bold tabular-nums text-foreground ring-1 ring-border">
                          {agency.rank}
                        </span>
                      </td>
                      <th scope="row" className="px-2 py-4 font-normal sm:px-4">
                        <Link
                          href={agency.profileHref}
                          className="flex items-center gap-3 font-semibold text-foreground hover:text-accent"
                        >
                          <AgencyLogo agency={agency} className="size-9" />
                          {agency.name}
                        </Link>
                      </th>
                      {scored ? null : facts.map((fact) => (
                        <td
                          key={fact.label}
                          className="whitespace-nowrap px-4 py-4 tabular-nums text-foreground last:pr-5 sm:last:pr-6"
                        >
                          {fact.value(agency) || (
                            <span className="text-muted-foreground">Not listed</span>
                          )}
                        </td>
                      ))}
                      {!scored ? null : scoreColumns.map((column) => (
                        <td key={column.key} className="px-4 py-4 last:pr-5 sm:last:pr-6">
                          <ScorePill
                            value={agency.scores[column.key]}
                            strong={column.key === "total"}
                          />
                        </td>
                      ))}
                      <td className="px-4 py-4 text-foreground">
                        {agency.location.city || agency.location.country || (
                          <span className="text-muted-foreground">Not listed</span>
                        )}
                        {agency.location.city && agency.location.country ? (
                          <span className="block text-xs text-muted-foreground">
                            {agency.location.country}
                          </span>
                        ) : null}
                      </td>
                      <td className="max-w-56 px-4 py-4 leading-relaxed text-foreground">
                        {agency.pricingModel ?? (
                          <span className="text-muted-foreground">Not listed</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-2 text-xs text-muted-foreground sm:hidden">
            Swipe the table sideways to see every column.
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}
