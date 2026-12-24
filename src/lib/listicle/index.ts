import listicleFile from "@/data/listicles.json";

import { slugify } from "@/lib/utils";
import { categories } from "@/lib/data/categories";
import { cities, getCity, type City } from "@/lib/data/cities";
import { rankingYear } from "@/lib/data/site";
import { normalizeListicle, refineListicle } from "./normalize";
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
      meta_title: `${category.name} Agencies in UAE ${rankingYear}`,
      meta_description: `${category.description} UAE list in progress, so start with our ${bySlug.get("web-development")?.agencies.length ?? 0} ranked agencies.`,
      heading: `${category.name} Agencies in UAE ${rankingYear}`,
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

/** Public path of a ranking: /categories/<service>, plus /<city> on a city page. */
export function listiclePath(listicle: Listicle): string {
  const base = `/categories/${listicle.slug}`;
  return listicle.city ? `${base}/${listicle.city.slug}` : base;
}

const inCity = (listicle: Listicle, city: City) =>
  listicle.agencies.filter(
    (agency) => agency.location.city === city.name || agency.officeCities.includes(city.name),
  );

/** "based in Dubai", or "with a base or office in Abu Dhabi" when some are headquartered elsewhere. */
const presence = (city: City, agencies: ListicleAgency[]) =>
  agencies.every((agency) => agency.location.city === city.name)
    ? `based in ${city.name}`
    : `with a base or office in ${city.name}`;

/** Every city page that has agencies to show. City pages exist for web development only. */
export function cityPages(): { slug: string; city: City; count: number }[] {
  const listicle = getListicle("web-development");
  if (!listicle) return [];
  return cities
    .map((city) => ({ slug: listicle.slug, city, count: inCity(listicle, city).length }))
    .filter((page) => page.count > 0);
}

/** Lowest to highest dollar figure in the given fields, as "$25 to $199". Empty when there are none. */
function dollarSpan(values: (string | undefined)[]): string {
  const figures = values.flatMap((value) =>
    (value?.match(/\d[\d,]*/g) ?? []).map((figure) => Number(figure.replace(/,/g, ""))),
  );
  if (figures.length === 0) return "";
  const low = `$${Math.min(...figures).toLocaleString("en-US")}`;
  const high = `$${Math.max(...figures).toLocaleString("en-US")}`;
  return low === high ? low : `${low} to ${high}`;
}

function cityFaqs(city: City, agencies: ListicleAgency[]): Listicle["faqs"] {
  const names = agencies.slice(0, 3).map((agency) => agency.name);
  const top =
    names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}` : names[0];
  const rates = dollarSpan(agencies.map((agency) => agency.hourlyRate));
  const minimums = dollarSpan(agencies.map((agency) => agency.minProject));

  return [
    {
      question: `Which are the best web development companies in ${city.name}?`,
      answer: `${top} lead our ${rankingYear} list of ${agencies.length} agencies ${presence(city, agencies)}. The order comes from the average of four scores out of 10: design taste, process, results and team depth.`,
    },
    ...(rates && minimums
      ? [
          {
            question: `How much does a web development company in ${city.name} charge?`,
            answer: `On Clutch, agencies on this page list hourly rates from ${rates} and minimum projects from ${minimums}, in US dollars. Those are starting points, so ask for a written quote against your own scope.`,
          },
        ]
      : []),
    ...(city.faqs ?? []),
  ];
}

/** The UAE ranking narrowed to one city and numbered from 1. Scores are unchanged. */
export function getCityListicle(slug: string, citySlug: string): Listicle | undefined {
  const city = getCity(citySlug);
  const listicle = getListicle(slug);
  if (!city || !listicle || !cityPages().some((p) => p.slug === slug && p.city === city)) {
    return undefined;
  }

  const agencies = inCity(listicle, city).map((agency, index) => ({ ...agency, rank: index + 1 }));
  const heading = `Top ${listicle.name} Agencies in ${city.name} ${rankingYear}`;

  return refineListicle(listicle, agencies, defaults.lists, {
    city: { slug: city.slug, name: city.name },
    heading,
    metaTitle: heading,
    metaDescription: `Compare ${agencies.length} web development companies in ${city.name} by score, hourly rate, team size and past clients. Free to use, and nobody can pay for a higher place.`,
    subheading: `Compare ${agencies.length} web development companies in ${city.name}, scored on design taste, process, results and team depth.`,
    description: `Web development agencies ${presence(city, agencies)}.`,
    readme: city.readme,
    faqs: cityFaqs(city, agencies),
    summarizePrompt: listicle.summarizePrompt.replace(
      "which UAE web development agencies are listed",
      `which ${city.name} web development agencies are listed`,
    ),
  });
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
  href: string;
  name: string;
  rank: number;
  total: number;
};

/**
 * One agency and every published ranking it appears in: UAE first, then its city.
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
      href: listiclePath(listicle),
      name: `${listicle.name} in UAE`,
      rank: entry.rank,
      total: listicle.agencies.length,
    });
    if (!agency || entry.rank < agency.rank) agency = entry;
  }

  if (!agency) return undefined;
  placements.sort((a, b) => a.rank - b.rank);

  // City positions come after the UAE ones, so the profile leads with the full ranking.
  for (const page of cityPages()) {
    const listicle = getCityListicle(page.slug, page.city.slug);
    const entry = listicle?.agencies.find((item) => item.slug === slug);
    if (!listicle || !entry) continue;
    placements.push({
      href: listiclePath(listicle),
      name: `${listicle.name} in ${page.city.name}`,
      rank: entry.rank,
      total: listicle.agencies.length,
    });
  }

  return { agency, placements };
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
