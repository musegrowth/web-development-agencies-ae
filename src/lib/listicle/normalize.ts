import { slugify } from "@/lib/utils";
import { rankingYear } from "@/lib/data/site";
import type {
  AgencyLink,
  AgencyScores,
  AgencyLocation,
  BadgeKey,
  Facet,
  Listicle,
  ListicleAgency,
  ListicleFlag,
  ListicleList,
  PlatformKey,
  RawAgency,
  RawCategory,
  RawScores,
  RawList,
  RawLocation,
  RawReadme,
  RawSubCategory,
  TeamSizeBucket,
} from "./types";

/* -------------------------------------------------------------------------- */
/*  Registries: the only place a key is turned into UI copy                   */
/* -------------------------------------------------------------------------- */

export const TEAM_SIZE_BUCKETS: {
  key: TeamSizeBucket;
  label: string;
  hint: string;
  min: number;
  max: number | null;
}[] = [
  { key: "boutique", label: "Boutique", hint: "2 – 9", min: 0, max: 9 },
  { key: "small", label: "Small", hint: "10 – 49", min: 10, max: 49 },
  { key: "medium", label: "Medium", hint: "50 – 249", min: 50, max: 249 },
  { key: "large", label: "Large", hint: "250 – 999", min: 250, max: 999 },
  { key: "enterprise", label: "Enterprise", hint: "1000+", min: 1000, max: null },
];

export const BADGES: Record<
  BadgeKey,
  { label: string; tone: "verified" | "platform" | "rated" | "partner" }
> = {
  verified: { label: "Verified", tone: "verified" },
  linkedin_verified: { label: "LinkedIn Verified", tone: "platform" },
  top_rated: { label: "Top Rated", tone: "rated" },
  google_partner: { label: "Google Partner", tone: "partner" },
  aws_partner: { label: "AWS Partner", tone: "partner" },
  enterprise_ready: { label: "Enterprise Ready", tone: "partner" },
};

const BADGE_KEYS = new Set(Object.keys(BADGES) as BadgeKey[]);

const PLATFORMS: {
  key: PlatformKey;
  label: string;
  field: keyof RawAgency;
}[] = [
  { key: "website", label: "Website", field: "website_url" },
  { key: "linkedin", label: "LinkedIn", field: "linkedin_url" },
  { key: "clutch", label: "Clutch", field: "clutch_url" },
  { key: "designrush", label: "DesignRush", field: "designrush_url" },
];

const DEFAULT_LISTS: RawList[] = [
  { key: "top-lists", label: "Full ranking", limit: null },
  { key: "top-10", label: "Top 10", limit: 10 },
  { key: "top-25", label: "Top 25", limit: 25 },
  { key: "top-50", label: "Top 50", limit: 50 },
];

const DEFAULT_SUMMARIZE_PROMPT =
  "Read {{URL}} and summarise it for me: the highest-ranked UAE web development agencies and what each is known for, how the ranking is decided, the typical team sizes and price bands, and what I should check before shortlisting a web developer.";

const FALLBACK_GRADIENTS = [
  // 600→800 stops: white initials stay at or above 4.5:1 across the gradient.
  "from-emerald-700 to-teal-900",
  "from-teal-700 to-emerald-900",
  "from-red-700 to-red-900",
  "from-neutral-700 to-black",
  "from-green-700 to-neutral-900",
  "from-red-800 to-neutral-900",
];

/* -------------------------------------------------------------------------- */
/*  Field-level normalisers: every one tolerates missing/loose admin input    */
/* -------------------------------------------------------------------------- */

function initialsFrom(name: string): string {
  const words = name
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter(Boolean);
  if (!words.length) return "AG";
  if (words.length === 1) return words[0]!.slice(0, 2).toUpperCase();
  return `${words[0]![0]}${words[1]![0]}`.toUpperCase();
}

function normalizeLocation(raw: RawLocation | undefined): AgencyLocation {
  if (typeof raw === "string") {
    const parts = raw
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean);
    const city = parts[0] ?? "";
    const state = parts[1] ?? parts[0] ?? "";
    const country = parts[2] ?? "";
    return { city, state, stateCode: "", country, label: parts.join(", ") };
  }

  const city = raw?.city?.trim() ?? "";
  const state = raw?.state?.trim() ?? "";
  const country = raw?.country?.trim() ?? "";
  // US-style addresses read "City, State"; elsewhere "City, Country", and a
  // state that repeats the city (Dubai, Dubai) is never shown twice.
  const region =
    state && state !== city && raw?.state_code?.trim() ? state : country || state;
  const label = [city, region !== city ? region : ""].filter(Boolean).join(", ");

  return {
    city,
    state: state || country,
    stateCode: raw?.state_code?.trim() ?? "",
    country: country || state,
    label: label || country || state || city,
  };
}

/** Uses the explicit bucket when present, otherwise parses the display range. */
function resolveTeamSizeBucket(
  bucket: string | undefined,
  display: string | undefined,
): TeamSizeBucket {
  const explicit = TEAM_SIZE_BUCKETS.find((item) => item.key === bucket);
  if (explicit) return explicit.key;

  const digits = (display ?? "").match(/\d[\d,]*/g);
  if (!digits?.length) return "small";

  const min = Number.parseInt(digits[0]!.replace(/,/g, ""), 10);
  if (!Number.isFinite(min)) return "small";

  const match = TEAM_SIZE_BUCKETS.find(
    (item) => min >= item.min && (item.max === null || min <= item.max),
  );
  return match?.key ?? "small";
}

function normalizeBadges(
  raw: string[] | undefined,
  agency: RawAgency,
): BadgeKey[] {
  const set = new Set<BadgeKey>();

  for (const entry of raw ?? []) {
    const key = entry.trim().toLowerCase().replace(/[\s-]+/g, "_") as BadgeKey;
    if (BADGE_KEYS.has(key)) set.add(key);
  }

  // A LinkedIn profile on file is itself the LinkedIn verification signal.
  if (agency.linkedin_url && set.has("verified")) set.add("linkedin_verified");

  return Array.from(set);
}

function normalizeLinks(agency: RawAgency): AgencyLink[] {
  return PLATFORMS.map(({ key, label, field }) => {
    const value = agency[field];
    const href = typeof value === "string" ? value.trim() : "";
    return { key, label, href, active: href.length > 0 };
  });
}

function normalizeAgency(raw: RawAgency, index: number): ListicleAgency {
  const name = raw.agency_title.trim();
  const slug = (raw.slug ?? slugify(name)).trim();
  const location = normalizeLocation(raw.location);
  const services = (raw.services ?? []).map((item) => item.trim()).filter(Boolean);
  const industries = (raw.industries ?? [])
    .map((item) => item.trim())
    .filter(Boolean);
  const badges = normalizeBadges(raw.badges, raw);
  const links = normalizeLinks(raw);
  // Default destination is the agency's own site; `getListicle` upgrades this
  // to an on-site profile route when one exists for the slug.
  const outbound = links.find((link) => link.active);

  return {
    slug,
    name,
    flag: raw.flag?.trim() ?? "",
    rank: typeof raw.rank === "number" ? raw.rank : index + 1,
    initials: raw.logo?.initials?.trim() || initialsFrom(name),
    gradient:
      raw.logo?.gradient?.trim() ||
      FALLBACK_GRADIENTS[index % FALLBACK_GRADIENTS.length]!,
    logoUrl: raw.logo?.url ?? raw.logo_url,
    tagline: raw.tagline?.trim() ?? "",
    description: raw.description?.trim() ?? "",
    location,
    teamSize: raw.team_size?.trim() ?? "",
    teamSizeBucket: resolveTeamSizeBucket(raw.team_size_bucket, raw.team_size),
    founded: raw.founded,
    minProject: raw.min_project,
    hourlyRate: raw.hourly_rate,
    pricingModel: raw.pricing_model?.trim() || undefined,
    officeCities: (raw.office_cities ?? []).map((item) => item.trim()).filter(Boolean),
    rating: raw.rating,
    reviews: raw.reviews,
    ratingSource: raw.rating_source?.trim() || undefined,
    scores: normalizeScores(raw.scores),
    badges,
    services,
    industries,
    highlights: (raw.highlights ?? []).filter(Boolean),
    links,
    profileHref: outbound?.href ?? "",
    profileExternal: Boolean(outbound),
    searchIndex: [
      name,
      location.label,
      location.country,
      raw.tagline ?? "",
      raw.description ?? "",
      services.join(" "),
      industries.join(" "),
    ]
      .join(" ")
      .toLowerCase(),
  };
}

/* -------------------------------------------------------------------------- */
/*  Facets: derived, never authored. Counts always reflect the JSON.          */
/* -------------------------------------------------------------------------- */

function countBy<T>(items: T[], pick: (item: T) => string[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const item of items) {
    for (const value of pick(item)) {
      if (!value) continue;
      counts.set(value, (counts.get(value) ?? 0) + 1);
    }
  }
  return counts;
}

function buildFacets(agencies: ListicleAgency[]): Listicle["facets"] {
  const teamCounts = countBy(agencies, (agency) => [agency.teamSizeBucket]);
  const locationCounts = countBy(agencies, (agency) => [agency.location.state]);
  const serviceCounts = countBy(agencies, (agency) => agency.services);

  const teamSizes: Facet[] = TEAM_SIZE_BUCKETS.filter(
    (bucket) => (teamCounts.get(bucket.key) ?? 0) > 0,
  ).map((bucket) => ({
    value: bucket.key,
    label: bucket.label,
    count: teamCounts.get(bucket.key) ?? 0,
  }));

  const locations: Facet[] = Array.from(locationCounts.entries())
    .map(([value, count]) => ({ value, label: value, count }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));

  const services: Facet[] = Array.from(serviceCounts.entries())
    .map(([value, count]) => ({ value, label: value, count }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));

  return {
    verified: agencies.filter((agency) => agency.badges.includes("verified"))
      .length,
    total: agencies.length,
    teamSizes,
    locations,
    services,
  };
}

function normalizeLists(
  lists: RawList[] | undefined,
  total: number,
): ListicleList[] {
  const source = lists?.length ? lists : DEFAULT_LISTS;
  const normalized = source.map((list) => ({
    key: list.key,
    label: list.label,
    limit: list.limit ?? null,
    description: list.description,
  }));

  // Nothing published yet: a "Top 10" tab over an empty list is noise.
  if (total === 0) return normalized.filter((list) => list.limit === null);

  // Keep every tab up to and including the first one that covers the whole
  // list: so 46 agencies still get a "Top 50" tab (it shows all 46), while a
  // 12-agency category stops at "Top 25" instead of offering three identical
  // views.
  // When an unlimited tab already shows every agency, a capped tab that would
  // also show every agency (2 agencies under "Top 10") is a duplicate view.
  const hasAllTab = normalized.some((list) => list.limit === null);
  let covered = hasAllTab;
  return normalized.filter((list, index) => {
    if (list.limit === null) return true;
    if (hasAllTab && list.limit < total) return true;
    if (index === 0) return true;
    if (covered) return false;
    if (list.limit >= total) covered = true;
    return true;
  });
}

/* -------------------------------------------------------------------------- */
/*  Page assembly                                                              */
/* -------------------------------------------------------------------------- */

export function normalizeListicle(
  category: Pick<RawCategory, "slug" | "name">,
  sub: RawSubCategory,
  defaults?: { lists?: RawList[]; summarize_prompt?: string },
): Listicle {
  const agencies = (sub.agencies ?? [])
    .map((agency, index) => normalizeAgency(agency, index))
    .sort((a, b) => a.rank - b.rank);

  const heading = sub.heading?.trim() || `Top ${sub.name} Agencies in ${rankingYear}`;
  const description = sub.description?.trim() ?? "";
  const readme = sub.readme
    ? { ...sub.readme, sections: sub.readme.sections ?? [] }
    : undefined;

  return {
    categorySlug: category.slug,
    categoryName: category.name,
    slug: sub.slug,
    name: sub.name,
    flag: (sub.flag as ListicleFlag) ?? "published",
    metaTitle: sub.meta_title?.trim() || heading,
    metaDescription: sub.meta_description?.trim() || description,
    heading,
    subheading: sub.subheading?.trim() ?? "",
    description,
    updated: sub.updated?.trim() ?? "",
    lists: normalizeLists(sub.lists ?? defaults?.lists, agencies.length),
    readme,
    faqs: sub.faqs ?? [],
    summarizePrompt:
      sub.summarize_prompt?.trim() ||
      defaults?.summarize_prompt?.trim() ||
      DEFAULT_SUMMARIZE_PROMPT,
    agencies,
    facets: buildFacets(agencies),
  };
}

/** The same ranking with fewer agencies and its own copy. Tabs and filter counts are rebuilt. */
export function refineListicle(
  listicle: Listicle,
  agencies: ListicleAgency[],
  lists: RawList[] | undefined,
  copy: Partial<Omit<Listicle, "agencies" | "facets" | "lists" | "readme">> & { readme?: RawReadme },
): Listicle {
  return {
    ...listicle,
    ...copy,
    readme: copy.readme ? { ...copy.readme, sections: copy.readme.sections ?? [] } : undefined,
    lists: normalizeLists(lists, agencies.length),
    agencies,
    facets: buildFacets(agencies),
  };
}

/** Keeps only finite scores in the 0 to 10 range, rounded to one decimal. */
function score(value: unknown): number | undefined {
  if (typeof value !== "number" || !Number.isFinite(value)) return undefined;
  if (value < 0 || value > 10) return undefined;
  return Math.round(value * 10) / 10;
}

function normalizeScores(raw: RawScores | undefined): AgencyScores {
  const design = score(raw?.design_taste);
  const process = score(raw?.process);
  const results = score(raw?.results);
  const team = score(raw?.team_depth);
  const parts = [design, process, results, team];
  const complete = parts.every((part) => part !== undefined);
  const average = complete
    ? Math.round(((parts as number[]).reduce((sum, part) => sum + part, 0) / parts.length) * 10) / 10
    : undefined;
  return { design, process, results, team, total: score(raw?.total) ?? average };
}
