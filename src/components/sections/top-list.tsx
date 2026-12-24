import Link from "next/link";
import { ArrowDown } from "lucide-react";

import { serviceHref } from "@/lib/directory";
import { cityPages, getListicle } from "@/lib/listicle";
import { AgencyLogo } from "@/components/listicle/agency-card";
import { Button } from "@/components/ui/button";

const RANKING_SLUG = "web-development";
const SHOWN = 5;

/** The first five of the UAE ranking, one line each, so the answer is on the first screen. */
export function TopList() {
  const agencies = [...(getListicle(RANKING_SLUG)?.agencies ?? [])].sort((a, b) => a.rank - b.rank);
  if (agencies.length === 0) return null;
  const cities = cityPages().filter((page) => page.slug === RANKING_SLUG);

  return (
    <div className="mt-7 sm:mt-10">
      <h2 className="sr-only">Top {SHOWN} web development agencies in UAE</h2>

      {/* One list, two layouts: rows on phones, five cards side by side from `md`. */}
      <ol className="overflow-hidden rounded-2xl border border-white/15 bg-ink/80 max-md:divide-y max-md:divide-white/10 md:grid md:grid-cols-5 md:gap-3 md:overflow-visible md:rounded-none md:border-0 md:bg-transparent">
        {agencies.slice(0, SHOWN).map((agency) => (
          <li key={agency.slug}>
            <Link
              href={agency.profileHref}
              className="group flex h-full items-center gap-3 px-3.5 py-2.5 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white md:flex-col md:items-start md:gap-0 md:rounded-2xl md:border md:border-white/15 md:bg-ink/80 md:p-4 md:hover:border-white/40 lg:p-5"
            >
              <span className="flex shrink-0 items-center gap-3 md:w-full md:flex-row-reverse md:justify-between">
                <span className="w-4 text-center font-display text-sm font-semibold tabular-nums text-white/70 md:w-auto">
                  <span className="max-md:hidden">#</span>
                  {agency.rank}
                </span>
                <AgencyLogo agency={agency} className="size-10 border-white/15 md:size-12" />
              </span>

              <span className="min-w-0 flex-1 md:mt-4 md:flex-none">
                <span className="block truncate font-display font-semibold leading-snug text-white lg:text-lg">
                  {agency.name}
                </span>
                <span className="mt-0.5 block text-sm leading-snug text-white/70">
                  {agency.location.city}
                  {agency.hourlyRate ? (
                    <span className="whitespace-nowrap max-[359px]:hidden md:block">
                      <span className="md:hidden">, </span>
                      {agency.hourlyRate}
                    </span>
                  ) : null}
                </span>
              </span>

              {agency.scores.total !== undefined ? (
                <span className="shrink-0 text-right md:mt-4 md:w-full md:text-left">
                  <span className="font-display text-xl font-bold leading-none tabular-nums text-white md:text-3xl">
                    <span className="sr-only">Score </span>
                    {agency.scores.total.toFixed(1)}
                    <span className="text-xs font-medium text-white/70 md:text-sm">/10</span>
                  </span>
                  <span aria-hidden className="mt-3 hidden h-1 overflow-hidden rounded-full bg-white/15 md:block">
                    <span
                      className="block h-full rounded-full bg-accent"
                      style={{ width: `${agency.scores.total * 10}%` }}
                    />
                  </span>
                </span>
              ) : null}
            </Link>
          </li>
        ))}
      </ol>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:mt-7 sm:gap-3">
        <Button asChild>
          {/* The comparison table further down this page. */}
          <a href="#compare">
            See all {agencies.length}
            <ArrowDown aria-hidden />
          </a>
        </Button>
        {cities.map(({ city }) => (
          <Button key={city.slug} asChild variant="outline-light" className="max-sm:px-4">
            <Link href={`${serviceHref(RANKING_SLUG)}/${city.slug}`}>{city.name}</Link>
          </Button>
        ))}
      </div>
    </div>
  );
}
