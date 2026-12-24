"use client";

import * as React from "react";
import { BadgeCheck, Globe2, MapPin, RotateCcw, Users } from "lucide-react";

import { cn } from "@/lib/utils";
import { TEAM_SIZE_BUCKETS } from "@/lib/listicle/normalize";
import type { Facet, Listicle, TeamSizeBucket } from "@/lib/listicle/types";

const LOCATION_COLLAPSED = 8;

function FilterGroup({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: typeof Users;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-border bg-elevated p-4 sm:rounded-3xl sm:p-5">
      <h3 className="text-overline flex items-center gap-2 text-foreground">
        <Icon className="size-3.5 text-accent" />
        {title}
      </h3>
      <div className="mt-3.5">{children}</div>
    </section>
  );
}

function Count({ value }: { value: number }) {
  return (
    <span className="shrink-0 rounded-full bg-muted px-1.5 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
      {value}
    </span>
  );
}

export function FilterSidebar({
  facets,
  teamSizes,
  onToggleTeamSize,
  location,
  onSelectLocation,
  onReset,
  isFiltered,
  className,
}: {
  facets: Listicle["facets"];
  teamSizes: TeamSizeBucket[];
  onToggleTeamSize: (bucket: TeamSizeBucket) => void;
  location: string;
  onSelectLocation: (value: string) => void;
  onReset: () => void;
  isFiltered: boolean;
  className?: string;
}) {
  const [showAllLocations, setShowAllLocations] = React.useState(false);

  const locations: Facet[] = showAllLocations
    ? facets.locations
    : facets.locations.slice(0, LOCATION_COLLAPSED);

  return (
    <aside className={cn("flex flex-col gap-3", className)}>
      {/* Quick stats ------------------------------------------------------ */}
      <section className="rounded-2xl border border-border bg-surface p-4 sm:rounded-3xl sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-overline text-foreground">
            Quick stats
          </h3>
          {isFiltered ? (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-accent"
            >
              <RotateCcw className="size-3" />
              Clear filters
            </button>
          ) : null}
        </div>

        <dl className="mt-3.5 flex flex-col gap-2.5">
          {facets.verified > 0 ? (
          <div className="flex items-center justify-between gap-2">
            <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <BadgeCheck className="size-3.5 text-success" />
              Verified
            </dt>
            <dd className="font-display text-lg font-bold tabular-nums text-foreground">
              {facets.verified}
            </dd>
          </div>
          ) : null}
          <div className="flex items-center justify-between gap-2">
            <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Users className="size-3.5" />
              Agencies
            </dt>
            <dd className="font-display text-lg font-bold tabular-nums text-foreground">
              {facets.total}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Globe2 className="size-3.5" />
              Locations
            </dt>
            <dd className="font-display text-lg font-bold tabular-nums text-foreground">
              {facets.locations.length}
            </dd>
          </div>
        </dl>
      </section>

      {/* Team size -------------------------------------------------------- */}
      {facets.teamSizes.length ? (
        <FilterGroup title="Team size" icon={Users}>
          <ul className="flex flex-col gap-0.5">
            {facets.teamSizes.map((facet) => {
              const bucket = TEAM_SIZE_BUCKETS.find(
                (item) => item.key === facet.value,
              );
              const checked = teamSizes.includes(facet.value as TeamSizeBucket);

              return (
                <li key={facet.value}>
                  <label
                    className={cn(
                      "flex cursor-pointer items-center gap-2.5 rounded-xl px-2 py-1.5 transition-colors",
                      checked ? "bg-accent-soft" : "hover:bg-surface",
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        onToggleTeamSize(facet.value as TeamSizeBucket)
                      }
                      className="peer sr-only"
                    />
                    <span
                      aria-hidden
                      className={cn(
                        "grid size-4 shrink-0 place-items-center rounded-[0.3rem] border transition-colors",
                        checked
                          ? "border-accent bg-accent text-primary-foreground"
                          : "border-input bg-background",
                        "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring",
                      )}
                    >
                      {checked ? (
                        <svg
                          viewBox="0 0 12 12"
                          className="size-2.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M2 6.4 4.6 9 10 3.4" />
                        </svg>
                      ) : null}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-xs text-foreground">
                      {facet.label}
                      {bucket ? (
                        <span className="ml-1 text-xs text-muted-foreground">
                          {bucket.hint}
                        </span>
                      ) : null}
                    </span>
                    <Count value={facet.count} />
                  </label>
                </li>
              );
            })}
          </ul>
        </FilterGroup>
      ) : null}

      {/* Location --------------------------------------------------------- */}
      {facets.locations.length > 1 ? (
        <FilterGroup title="Location" icon={MapPin}>
          <ul className="flex flex-col gap-0.5">
            <li>
              <button
                type="button"
                onClick={() => onSelectLocation("all")}
                aria-pressed={location === "all"}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-xl px-2 py-1.5 text-left transition-colors",
                  location === "all" ? "bg-accent-soft" : "hover:bg-surface",
                )}
              >
                <span
                  className={cn(
                    "min-w-0 flex-1 truncate text-xs",
                    location === "all"
                      ? "font-medium text-accent-soft-foreground"
                      : "text-foreground",
                  )}
                >
                  All locations
                </span>
                <Count value={facets.total} />
              </button>
            </li>

            {locations.map((facet) => {
              const active = location === facet.value;

              return (
                <li key={facet.value}>
                  <button
                    type="button"
                    onClick={() => onSelectLocation(facet.value)}
                    aria-pressed={active}
                    className={cn(
                      "flex w-full items-center gap-2.5 rounded-xl px-2 py-1.5 text-left transition-colors",
                      active ? "bg-accent-soft" : "hover:bg-surface",
                    )}
                  >
                    <span
                      className={cn(
                        "min-w-0 flex-1 truncate text-xs",
                        active
                          ? "font-medium text-accent-soft-foreground"
                          : "text-foreground",
                      )}
                    >
                      {facet.label}
                    </span>
                    <Count value={facet.count} />
                  </button>
                </li>
              );
            })}
          </ul>

          {facets.locations.length > LOCATION_COLLAPSED ? (
            <button
              type="button"
              onClick={() => setShowAllLocations((open) => !open)}
              className="mt-2 px-2 text-xs font-medium text-accent transition-opacity hover:opacity-75"
            >
              {showAllLocations
                ? "Show fewer locations"
                : `Show ${facets.locations.length - LOCATION_COLLAPSED} more ${facets.locations.length - LOCATION_COLLAPSED === 1 ? "location" : "locations"}`}
            </button>
          ) : null}
        </FilterGroup>
      ) : null}
    </aside>
  );
}
