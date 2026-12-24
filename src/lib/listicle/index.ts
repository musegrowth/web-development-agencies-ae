import listicleFile from "@/data/listicles.json";

import { slugify } from "@/lib/utils";
import { categories } from "@/lib/data/categories";
import { rankingYear } from "@/lib/data/site";
import { normalizeListicle } from "./normalize";
import type {
  Listicle,
  ListicleAgency,
  ListicleFile,
} from "./types";

/* -------------------------------------------------------------------------- */
/*  The JSON file is the source of truth.                                      */
/*                                                                            */
/*  `src/data/listicles.json` holds categories → sub_categories → agencies.    */
/*  Everything below is read-only derivation: no component ever imports the    */
/*  JSON directly, and nothing here writes content of its own.                 */
/*                                                                            */
/*  Specialisms with no ranking in the JSON yet come from the category list    */
/*  and render the same page in its "Ranking in progress" state.               */
/* -------------------------------------------------------------------------- */

const file = listicleFile as unknown as ListicleFile;

const defaults = {
  lists: file.defaults?.lists,
  summarize_prompt: file.defaults?.summarize_prompt,
};

/** Every ranked agency has a profile page at /agencies/[slug]; cards link there. */
function withProfileRoutes(listicle: Listicle): Listicle {
  for (const agency of listicle.agencies) {
    agency.profileHref = `/agencies/${agency.slug}`;
    agency.profileExternal = false;
  }
  return listicle;
}

const bySlug = new Map<string, Listicle>();
/** Slugs explicitly unpublished in the JSON: these must not get a placeholder page. */
const draftSlugs = new Set<string>();

for (const category of file.categories ?? []) {
  for (const sub of category.sub_categories ?? []) {
    if (sub.flag === "draft") {
      draftSlugs.add(sub.slug);
      continue;
    }
    bySlug.set(sub.slug, withProfileRoutes(normalizeListicle(category, sub, defaults)));
  }
}

/** A specialism without a ranking yet: same shape, no agencies. */
function placeholderListicle(slug: string): Listicle | undefined {
  const category = categories.find((item) => item.slug === slug);
  if (!category) return undefined;

  return normalizeListicle(
    { slug: slugify(category.group), name: category.group },
    {
      slug: category.slug,
      name: category.name,
      flag: "published",
      meta_title: `${category.name} Agencies in the UAE (${rankingYear})`,
      meta_description: `${category.description} This list is in progress.`,
      heading: `${category.name} Agencies in the UAE (${rankingYear})`,
      description: category.description,
    },
    defaults,
  );
}

/* -------------------------------------------------------------------------- */
/*  Public API                                                                */
/* -------------------------------------------------------------------------- */

export function getListicle(slug: string): Listicle | undefined {
  if (draftSlugs.has(slug)) return undefined;
  return bySlug.get(slug) ?? placeholderListicle(slug);
}

/** Every routable listicle: JSON pages plus every specialism not held back as drafts. */
export function publishedListicleSlugs(): string[] {
  const slugs = new Set(bySlug.keys());
  for (const category of categories) {
    if (!draftSlugs.has(category.slug)) slugs.add(category.slug);
  }
  return Array.from(slugs);
}

/**
 * Agencies for the home page: the top-ranked entries across every published
 * listicle, best rank first, each agency once.
 */
export function getFeaturedListicleAgencies(limit = 6): ListicleAgency[] {
  const seen = new Set<string>();
  const all: ListicleAgency[] = [];
  for (const slug of publishedListicleSlugs()) {
    for (const agency of getListicle(slug)?.agencies ?? []) {
      if (seen.has(agency.slug)) continue;
      seen.add(agency.slug);
      all.push(agency);
    }
  }
  return all.sort((a, b) => a.rank - b.rank).slice(0, limit);
}

type AgencyPlacement = {
  slug: string;
  name: string;
  rank: number;
  total: number;
};

/**
 * One agency and every published ranking it appears in, best rank first.
 * The agency data comes from its best-ranked entry.
 */
export function getAgencyProfile(
  slug: string,
): { agency: ListicleAgency; placements: AgencyPlacement[] } | undefined {
  const placements: AgencyPlacement[] = [];
  let agency: ListicleAgency | undefined;

  for (const listicleSlug of publishedListicleSlugs()) {
    const listicle = getListicle(listicleSlug);
    const entry = listicle?.agencies.find((item) => item.slug === slug);
    if (!listicle || !entry) continue;
    placements.push({
      slug: listicle.slug,
      name: listicle.name,
      rank: entry.rank,
      total: listicle.agencies.length,
    });
    if (!agency || entry.rank < agency.rank) agency = entry;
  }

  if (!agency) return undefined;
  return { agency, placements: placements.sort((a, b) => a.rank - b.rank) };
}

/** Slugs of every agency that has a profile page. */
export function agencyProfileSlugs(): string[] {
  return getFeaturedListicleAgencies(Number.MAX_SAFE_INTEGER).map((agency) => agency.slug);
}

function toDate(value: string | undefined): Date | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

/** When listicles.json was last edited: its top-level `updated`, if that is a date. */
export function listicleDataUpdated(): Date | undefined {
  return toDate(file.updated);
}

/**
 * When one listicle page last changed: its own `updated` if that reads as a
 * date, else the file's. Placeholder pages have no date on file.
 */
export function listicleUpdated(slug: string): Date | undefined {
  const listicle = bySlug.get(slug);
  if (!listicle) return undefined;
  return toDate(listicle.updated) ?? listicleDataUpdated();
}

/** Sub-categories that sit under the same parent category, for the sidebar. */
export function getRelatedListicles(
  listicle: Listicle,
  limit = 6,
): { slug: string; name: string; count: number }[] {
  const fromJson = (file.categories ?? [])
    .filter((category) => category.slug === listicle.categorySlug)
    .flatMap((category) => category.sub_categories ?? [])
    .filter((sub) => sub.slug !== listicle.slug && sub.flag !== "draft")
    .map((sub) => ({
      slug: sub.slug,
      name: sub.name,
      count: (sub.agencies ?? []).length,
    }));

  const placeholders = categories
    .filter(
      (category) =>
        slugify(category.group) === listicle.categorySlug &&
        category.slug !== listicle.slug &&
        !draftSlugs.has(category.slug) &&
        !fromJson.some((item) => item.slug === category.slug),
    )
    .map((category) => ({
      slug: category.slug,
      name: category.name,
      count: 0,
    }));

  return [...fromJson, ...placeholders].slice(0, limit);
}

export * from "./types";
