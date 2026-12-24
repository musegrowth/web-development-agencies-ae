/* -------------------------------------------------------------------------- */
/*  Listicle content model                                                    */
/*                                                                            */
/*  These types mirror `src/data/listicles.json` one-for-one. The JSON file is */
/*  the single source of truth for every listicle page: a site admin edits the */
/*  JSON, the page re-renders. No UI component reads a hardcoded agency.       */
/* -------------------------------------------------------------------------- */

/** Editorial state of a listicle page. Only `published` is rendered publicly. */
export type ListicleFlag = "published" | "draft" | "featured";

/** Canonical team-size buckets used by the sidebar facet. */
export type TeamSizeBucket =
  | "boutique"
  | "small"
  | "medium"
  | "large"
  | "enterprise";

/** Verification / partnership markers rendered as badges on an agency card. */
export type BadgeKey =
  | "verified"
  | "linkedin_verified"
  | "top_rated"
  | "google_partner"
  | "aws_partner"
  | "enterprise_ready";

/** Platforms rendered as footer icons on an agency card. */
export type PlatformKey = "website" | "linkedin" | "clutch" | "designrush";

export type RawLocation =
  | string
  | {
      city?: string;
      state?: string;
      state_code?: string;
      country?: string;
    };

/** One agency row inside a sub-category. Every field is optional but `agency_title`. */
export type RawAgency = {
  slug?: string;
  agency_title: string;
  /** Country flag emoji shown beside the location, e.g. "🇺🇸". */
  flag?: string;
  rank?: number;
  logo?: { initials?: string; gradient?: string; url?: string };
  logo_url?: string;
  tagline?: string;
  description?: string;
  location?: RawLocation;
  team_size?: string;
  team_size_bucket?: TeamSizeBucket;
  founded?: number;
  min_project?: string;
  hourly_rate?: string;
  /** How the agency charges, e.g. "Project-based, monthly retainer". */
  pricing_model?: string;
  /** Other UAE cities with an office. The agency also joins those city pages. */
  office_cities?: string[];
  rating?: number;
  reviews?: number;
  /** Where the rating comes from, e.g. "Clutch". Shown as "50 reviews on Clutch". */
  rating_source?: string;
  /** Editorial scores out of 10, shown in the home comparison table. */
  scores?: RawScores;
  badges?: string[];
  services?: string[];
  industries?: string[];
  highlights?: string[];
  website_url?: string;
  linkedin_url?: string;
  clutch_url?: string;
  designrush_url?: string;
};

export type RawReadmeSection = {
  heading: string;
  body: string;
  bullets?: string[];
};

export type RawReadme = {
  title?: string;
  summary?: string;
  sections?: RawReadmeSection[];
};

export type RawFaq = { question: string; answer: string };

/** A named tab in the list navigation. `limit` caps how many agencies show. */
export type RawList = {
  key: string;
  label: string;
  limit?: number | null;
  description?: string;
};

export type RawSubCategory = {
  slug: string;
  name: string;
  flag?: ListicleFlag;
  meta_title?: string;
  meta_description?: string;
  heading?: string;
  subheading?: string;
  description?: string;
  updated?: string;
  lists?: RawList[];
  readme?: RawReadme;
  faqs?: RawFaq[];
  summarize_prompt?: string;
  agencies?: RawAgency[];
};

export type RawCategory = {
  slug: string;
  name: string;
  description?: string;
  sub_categories: RawSubCategory[];
};

export type ListicleFile = {
  version?: string;
  updated?: string;
  defaults?: {
    lists?: RawList[];
    summarize_prompt?: string;
    team_size_buckets?: Record<string, { label: string; min: number; max: number | null }>;
  };
  categories: RawCategory[];
};

/* -------------------------------------------------------------------------- */
/*  Normalised (view) model: what components actually consume                 */
/* -------------------------------------------------------------------------- */

export type RawScores = {
  design_taste?: number;
  process?: number;
  results?: number;
  team_depth?: number;
  /** Optional override; otherwise the average of the four scores. */
  total?: number;
};

/** Scores out of 10. A missing value means "not scored yet". */
export type AgencyScores = {
  design?: number;
  process?: number;
  results?: number;
  team?: number;
  total?: number;
};

export type AgencyLocation = {
  city: string;
  /** State / province / region: this is the Location facet label. */
  state: string;
  stateCode: string;
  country: string;
  /** "San Francisco, California" */
  label: string;
};

export type AgencyLink = {
  key: PlatformKey;
  label: string;
  href: string;
  /** false → icon renders gray/inactive. */
  active: boolean;
};

export type ListicleAgency = {
  slug: string;
  name: string;
  flag: string;
  rank: number;
  initials: string;
  gradient: string;
  logoUrl?: string;
  tagline: string;
  description: string;
  location: AgencyLocation;
  teamSize: string;
  teamSizeBucket: TeamSizeBucket;
  founded?: number;
  minProject?: string;
  hourlyRate?: string;
  pricingModel?: string;
  officeCities: string[];
  rating?: number;
  reviews?: number;
  ratingSource?: string;
  scores: AgencyScores;
  badges: BadgeKey[];
  services: string[];
  industries: string[];
  highlights: string[];
  links: AgencyLink[];
  /** Where the card headline points: an on-site profile when one exists, else the agency site. */
  profileHref: string;
  profileExternal: boolean;
  /** Lowercased haystack used by the search box. */
  searchIndex: string;
};

export type Facet = { value: string; label: string; count: number };

export type ListicleList = {
  key: string;
  label: string;
  limit: number | null;
  description?: string;
};

export type Listicle = {
  /** Set on city pages only: the ranking narrowed to one city. */
  city?: { slug: string; name: string };
  categorySlug: string;
  categoryName: string;
  slug: string;
  name: string;
  flag: ListicleFlag;
  metaTitle: string;
  metaDescription: string;
  heading: string;
  subheading: string;
  description: string;
  updated: string;
  lists: ListicleList[];
  readme?: RawReadme & { sections: RawReadmeSection[] };
  faqs: RawFaq[];
  summarizePrompt: string;
  agencies: ListicleAgency[];
  facets: {
    verified: number;
    total: number;
    teamSizes: Facet[];
    locations: Facet[];
    services: Facet[];
  };
};
