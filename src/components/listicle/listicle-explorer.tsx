"use client";

import * as React from "react";
import { Info, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Listicle, TeamSizeBucket } from "@/lib/listicle/types";
import { Button } from "@/components/ui/button";
import { FilterSidebar } from "./filter-sidebar";
import { ListicleAgencyCard } from "./agency-card";

export function ListicleExplorer({ listicle }: { listicle: Listicle }) {
  const firstList = listicle.lists[0];

  const [activeList, setActiveList] = React.useState(firstList?.key ?? "top-lists");
  const [query, setQuery] = React.useState("");
  const [teamSizes, setTeamSizes] = React.useState<TeamSizeBucket[]>([]);
  const [location, setLocation] = React.useState("all");
  const [filtersOpen, setFiltersOpen] = React.useState(false);

  // A search from the home page lands here as ?q=…; pre-fill the filter box.
  React.useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    if (q) setQuery(q);
  }, []);

  const limit =
    listicle.lists.find((list) => list.key === activeList)?.limit ?? null;

  const results = React.useMemo(() => {
    const needle = query.trim().toLowerCase();

    const filtered = listicle.agencies.filter((agency) => {
      if (needle && !agency.searchIndex.includes(needle)) return false;
      if (teamSizes.length && !teamSizes.includes(agency.teamSizeBucket)) {
        return false;
      }
      if (location !== "all" && agency.location.state !== location) return false;
      return true;
    });

    return limit ? filtered.slice(0, limit) : filtered;
  }, [listicle.agencies, query, teamSizes, location, limit]);

  const isFiltered =
    query.trim().length > 0 || teamSizes.length > 0 || location !== "all";

  const toggleTeamSize = React.useCallback((bucket: TeamSizeBucket) => {
    setTeamSizes((current) =>
      current.includes(bucket)
        ? current.filter((item) => item !== bucket)
        : [...current, bucket],
    );
  }, []);

  // Clicking the active location clears it, so the filter can be undone
  // without hunting for "All Locations".
  const selectLocation = React.useCallback((value: string) => {
    setLocation((current) => (current === value ? "all" : value));
  }, []);

  const reset = React.useCallback(() => {
    setQuery("");
    setTeamSizes([]);
    setLocation("all");
  }, []);

  const activeFilterCount = teamSizes.length + (location === "all" ? 0 : 1);
  // "Nothing published yet" and "your filters excluded everything" are different
  // states and must not share the same copy or the same call to action.
  const isEmptyListicle = listicle.agencies.length === 0;

  // One view needs no tabs, and on phones the list matters more than "Top 10".
  const hasTabs = listicle.lists.length > 1;

  return (
    <div>
      {/* List navigation -------------------------------------------------- */}
      {hasTabs ? <nav
        aria-label="Agency list views"
        className="-mx-5 hidden overflow-x-auto border-b border-border px-5 no-scrollbar sm:-mx-6 sm:block sm:px-6 lg:mx-0 lg:px-0"
      >
        <ul className="flex min-w-max items-center gap-1">
          {listicle.lists.map((list) => {
            const active = list.key === activeList;

            return (
              <li key={list.key}>
                <button
                  type="button"
                  onClick={() => setActiveList(list.key)}
                  aria-pressed={active}
                  className={cn(
                    "relative px-3.5 py-3 text-sm font-medium transition-colors sm:px-4",
                    active
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {list.label}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-2 -bottom-px h-[2px] rounded-full transition-colors duration-150",
                      active ? "bg-accent-strong" : "bg-transparent",
                    )}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </nav> : null}

      <div
        className={cn(
          "grid grid-cols-1 lg:grid-cols-[17rem_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-8",
          hasTabs && "sm:mt-6",
        )}
      >
        <div className="flex items-center gap-2 lg:col-start-2">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <label htmlFor="listicle-filter" className="sr-only">
              Filter agencies by name or location
            </label>
            <input
              id="listicle-filter"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Name or location"
              className="h-12 w-full rounded-full border border-input bg-elevated pl-11 pr-11 text-base text-foreground sm:text-sm shadow-soft transition-colors placeholder:text-muted-foreground focus-visible:border-accent/60"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
              >
                <X className="size-3.5" />
                <span className="sr-only">Clear search</span>
              </button>
            ) : null}
          </div>
          <button
            type="button"
            onClick={() => setFiltersOpen((open) => !open)}
            aria-expanded={filtersOpen}
            aria-controls="listicle-filters"
            className="flex h-12 shrink-0 items-center gap-2 rounded-full border border-border bg-elevated px-4 text-sm font-medium text-foreground transition-colors hover:border-border-strong lg:hidden"
          >
            <SlidersHorizontal aria-hidden className="size-4 text-accent" />
            Filters
            {activeFilterCount ? (
              <span className="rounded-full bg-primary px-1.5 py-0.5 text-xs font-semibold text-primary-foreground">
                {activeFilterCount}
              </span>
            ) : null}
          </button>
        </div>

        {/* Filters ------------------------------------------------------- */}
        <div id="listicle-filters" className="lg:sticky lg:top-24 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-start">
          <h2 className="sr-only">Filter agencies</h2>
          <FilterSidebar
            facets={listicle.facets}
            teamSizes={teamSizes}
            onToggleTeamSize={toggleTeamSize}
            location={location}
            onSelectLocation={selectLocation}
            onReset={reset}
            isFiltered={isFiltered}
            className={cn(
              "mt-3 lg:mt-0 lg:flex lg:max-h-[calc(100dvh-8rem)] lg:overflow-y-auto lg:overscroll-contain lg:pr-1",
              filtersOpen ? "flex" : "hidden",
            )}
          />
        </div>

        {/* Results -------------------------------------------------------- */}
        <div className="lg:col-start-2">
          <h2 className="sr-only">Ranked agencies</h2>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p aria-live="polite" className="text-sm text-muted-foreground">
              Showing{" "}
              <span className="font-semibold text-foreground">
                {results.length}
              </span>{" "}
              {results.length === 1 ? "agency" : "agencies"}
              {results.length !== listicle.facets.total ? (
                <span> of {listicle.facets.total}</span>
              ) : null}
            </p>

            {isFiltered ? (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-accent transition-opacity hover:opacity-75"
              >
                <RotateCcw className="size-3" />
                Clear filters
              </button>
            ) : null}
          </div>

          {results.length ? (
            <ol className="mt-3 grid grid-cols-1 gap-3 sm:mt-5 sm:gap-4 md:grid-cols-2">
              {results.map((agency) => (
                <li key={agency.slug} className="h-full">
                  <ListicleAgencyCard agency={agency} />
                </li>
              ))}
            </ol>
          ) : isEmptyListicle ? (
            <div className="mt-5 rounded-2xl border border-dashed border-border-strong bg-surface p-10 text-center sm:rounded-3xl">
              <span className="mx-auto grid size-11 place-items-center rounded-2xl bg-background text-accent">
                <Info className="size-5" />
              </span>
              <p className="mt-4 text-sm font-medium text-foreground">
                This ranking has not been published yet
              </p>
              <p className="mx-auto mt-1.5 max-w-md text-sm leading-relaxed text-muted-foreground">
                Our editorial team is completing reference checks for this
                category. Ranked agencies will appear here once published.
              </p>
            </div>
          ) : (
            <div className="mt-5 rounded-2xl border border-dashed border-border-strong bg-surface p-10 text-center sm:rounded-3xl">
              <p className="text-sm font-medium text-foreground">
                No agencies match these filters
              </p>
              <p className="mx-auto mt-1.5 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Widen the team size or location filter, or clear the search to
                see the full ranked list again.
              </p>
              <Button size="md" variant="outline" onClick={reset} className="mt-5">
                <RotateCcw />
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
