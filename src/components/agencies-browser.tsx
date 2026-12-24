"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { ChevronDown, RotateCcw, Search, SlidersHorizontal } from "lucide-react";

import { cn } from "@/lib/utils";

import type { ListicleAgency } from "@/lib/listicle/types";
import { ListicleAgencyCard } from "@/components/listicle/agency-card";

type Option = { value: string; count: number };

function optionsFor(
  agencies: ListicleAgency[],
  pick: (a: ListicleAgency) => string[],
): Option[] {
  const counts = new Map<string, number>();
  for (const agency of agencies) {
    for (const value of new Set(pick(agency))) {
      if (value) counts.set(value, (counts.get(value) ?? 0) + 1);
    }
  }
  return Array.from(counts, ([value, count]) => ({ value, count })).sort(
    (a, b) => b.count - a.count || a.value.localeCompare(b.value),
  );
}

const EMPTY = { q: "", service: "", industry: "", team: "", country: "" };

/** One cell of the joined filter bar: small label on top, a borderless select below. */
function FilterCell({
  id,
  label,
  anyLabel,
  value,
  onChange,
  options,
  format = (option) => `${option.value} (${option.count})`,
  className,
}: {
  id: string;
  label: string;
  anyLabel: string;
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  format?: (option: Option) => string;
  className?: string;
}) {
  const active = value !== "";
  return (
    <div
      className={cn(
        "relative h-16 bg-elevated transition-colors focus-within:bg-surface hover:bg-surface",
        active &&
          "bg-accent-soft/60 hover:bg-accent-soft/60 focus-within:bg-accent-soft/60",
        className,
      )}
    >
      {/* The select fills the cell so a click anywhere opens it; the label sits on top. */}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-2.5 text-xs font-semibold text-foreground"
      >
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={cn(
          "absolute inset-0 w-full cursor-pointer appearance-none truncate bg-transparent pb-2 pl-4 pr-10 pt-6 text-sm outline-none",
          active
            ? "font-semibold text-accent-soft-foreground"
            : "text-muted-foreground",
        )}
      >
        <option value="">{anyLabel}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {format(option)}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden
        className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
      />
    </div>
  );
}

/**
 * Follows ?q= in the address bar, so a search from the navbar updates the
 * list even when this page is already open. Kept in its own component inside
 * Suspense so the full list still renders in the static HTML.
 */
function QueryFromUrl({ onQuery }: { onQuery: (q: string) => void }) {
  const q = useSearchParams().get("q");
  React.useEffect(() => {
    if (q !== null) onQuery(q);
  }, [q, onQuery]);
  return null;
}

export function AgenciesBrowser({ agencies }: { agencies: ListicleAgency[] }) {
  const [filters, setFilters] = React.useState(EMPTY);
  const set = (key: keyof typeof EMPTY) => (value: string) =>
    setFilters((current) => ({ ...current, [key]: value }));

  // Deep links such as /agencies?q=dubai prefill the search box.
  const applyQuery = React.useCallback(
    (q: string) => setFilters((current) => ({ ...current, q })),
    [],
  );

  const services = React.useMemo(
    () => optionsFor(agencies, (a) => a.services),
    [agencies],
  );
  const industries = React.useMemo(
    () => optionsFor(agencies, (a) => a.industries),
    [agencies],
  );
  const teams = React.useMemo(
    () => optionsFor(agencies, (a) => [a.teamSize]),
    [agencies],
  );
  const countries = React.useMemo(
    () => optionsFor(agencies, (a) => [a.location.state]),
    [agencies],
  );

  const query = filters.q.trim().toLowerCase();
  const shown = agencies.filter(
    (agency) =>
      (!query || agency.searchIndex.includes(query)) &&
      (!filters.service || agency.services.includes(filters.service)) &&
      (!filters.industry || agency.industries.includes(filters.industry)) &&
      (!filters.team || agency.teamSize === filters.team) &&
      (!filters.country || agency.location.state === filters.country),
  );
  const filtered = Object.values(filters).some(Boolean);
  const [open, setOpen] = React.useState(false);
  const activeCount = [filters.service, filters.industry, filters.team, filters.country].filter(Boolean).length;
  const cell = open ? undefined : "max-lg:hidden";

  return (
    <div>
      <React.Suspense fallback={null}>
        <QueryFromUrl onQuery={applyQuery} />
      </React.Suspense>
      <div
        role="search"
        className="relative z-10 -mt-9 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border shadow-lift lg:grid-cols-[minmax(0,2fr)_repeat(4,minmax(0,1fr))]"
      >
        <div className="relative col-span-2 flex items-center bg-elevated focus-within:bg-surface lg:col-span-1">
          <Search
            aria-hidden
            className="pointer-events-none absolute left-4 size-5 text-accent"
          />
          <label htmlFor="agency-q" className="sr-only">
            Search agencies
          </label>
          <input
            id="agency-q"
            type="search"
            value={filters.q}
            onChange={(event) => set("q")(event.target.value)}
            placeholder="Name, city or service"
            autoComplete="off"
            className="h-14 w-full min-w-0 bg-transparent pl-12 pr-4 text-base lg:h-16 text-foreground outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
          />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            className="mr-2 inline-flex h-10 shrink-0 items-center gap-2 rounded-lg border border-border px-3 text-sm font-medium text-foreground lg:hidden"
          >
            <SlidersHorizontal aria-hidden className="size-4 text-accent" />
            Filters{activeCount ? ` (${activeCount})` : ""}
          </button>
        </div>
        <FilterCell
          className={cell}
          id="agency-service"
          label="Service"
          anyLabel="Any service"
          value={filters.service}
          onChange={set("service")}
          options={services}
        />
        <FilterCell
          className={cell}
          id="agency-industry"
          label="Industry"
          anyLabel="Any industry"
          value={filters.industry}
          onChange={set("industry")}
          options={industries}
        />
        <FilterCell
          className={cell}
          id="agency-team"
          label="Team size"
          anyLabel="Any size"
          value={filters.team}
          onChange={set("team")}
          options={teams}
          format={(option) => `${option.value} people (${option.count})`}
        />
        <FilterCell
          className={cell}
          id="agency-country"
          label="Emirate"
          anyLabel="Any emirate"
          value={filters.country}
          onChange={set("country")}
          options={countries}
        />
      </div>

      <div className="mt-5 flex sm:mt-8 items-center justify-between gap-4">
        <p role="status" className="text-sm text-muted-foreground">
          Showing{" "}
          <span className="font-semibold text-foreground">{shown.length}</span>{" "}
          of {agencies.length} agencies
        </p>
        {filtered ? (
          <button
            type="button"
            onClick={() => setFilters(EMPTY)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
          >
            <RotateCcw aria-hidden className="size-3.5" />
            Clear filters
          </button>
        ) : null}
      </div>

      {shown.length > 0 ? (
        <ol className="mt-3 grid grid-cols-1 gap-3 sm:mt-5 sm:gap-5 md:grid-cols-2">
          {shown.map((agency) => (
            <li key={agency.slug} className="h-full">
              <ListicleAgencyCard agency={agency} />
            </li>
          ))}
        </ol>
      ) : (
        <div className="mt-4 rounded-2xl border border-dashed border-border-strong bg-surface p-10 text-center">
          <p className="text-base font-semibold text-foreground">
            No agencies match those filters
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try a broader search or clear a filter.
          </p>
          <button
            type="button"
            onClick={() => setFilters(EMPTY)}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
          >
            <RotateCcw aria-hidden className="size-3.5" />
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
