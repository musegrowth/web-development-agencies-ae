import { categories, categoryGroups } from "@/lib/data/categories";
import type { ListicleAgency } from "@/lib/listicle/types";

/** URL of one service hub inside the directory. */
export const serviceHref = (slug: string) => `/categories/${slug}`;

/** Services grouped the same way as the category data. */
export function servicesByGroup() {
  return categoryGroups.map((group) => ({
    group,
    services: categories.filter((category) => category.group === group),
  }));
}

type Tally = { label: string; count: number };

function topOf(values: string[]): Tally | undefined {
  const counts = new Map<string, number>();
  for (const value of values) {
    if (value) counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  let best: Tally | undefined;
  for (const [label, count] of counts) {
    if (!best || count > best.count) best = { label, count };
  }
  return best;
}

function median(values: number[]): number | undefined {
  if (values.length === 0) return undefined;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  const upper = sorted[mid] as number;
  return sorted.length % 2 ? upper : ((sorted[mid - 1] as number) + upper) / 2;
}

/** Figures for a service hub, all computed from the ranked agencies. */
export function serviceStats(agencies: ListicleAgency[]) {
  const rated = agencies.filter((agency) => typeof agency.rating === "number");
  const medianRating = median(rated.map((agency) => agency.rating as number));
  const reviews = rated.reduce((sum, agency) => sum + (agency.reviews ?? 0), 0);
  const founded = agencies
    .map((agency) => agency.founded)
    .filter((year): year is number => typeof year === "number");

  return {
    total: agencies.length,
    rated: rated.length,
    medianRating,
    reviews,
    topCity: topOf(agencies.map((agency) => agency.location.city)),
    topCountry: topOf(agencies.map((agency) => agency.location.country)),
    topTeamSize: topOf(agencies.map((agency) => agency.teamSize)),
    oldest: founded.length ? Math.min(...founded) : undefined,
    newest: founded.length ? Math.max(...founded) : undefined,
  };
}

/** "A", "A and B", "A, B and C". */
export function listNames(names: string[]): string {
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

