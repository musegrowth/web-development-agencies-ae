import { categories } from "@/lib/data/categories";
import { cityPages, getListicle } from "@/lib/listicle";

export type SearchItem = {
  kind: "specialism" | "agency";
  label: string;
  /** Secondary line: group for a specialism, location for an agency. */
  meta: string;
  href: string;
  /** Agency mark, when one is on file. */
  logoUrl?: string;
  /** Lowercased text the query is matched against. */
  haystack: string;
};

/** Specialisms plus ranked agencies, flattened for the site search box. */
export function buildSearchItems(): SearchItem[] {
  const specialisms: SearchItem[] = categories.map((category) => ({
    kind: "specialism",
    label: category.name,
    meta: category.group,
    href: `/categories/${category.slug}`,
    haystack: `${category.name} ${category.group} ${category.description}`.toLowerCase(),
  }));

  const cityItems: SearchItem[] = cityPages().map(({ slug, city, count }) => ({
    kind: "specialism",
    label: `Web Development in ${city.name}`,
    meta: `${count} agencies`,
    href: `/categories/${slug}/${city.slug}`,
    haystack: `web development agencies in ${city.name}`.toLowerCase(),
  }));

  const ranking = getListicle("web-development");
  const agencies: SearchItem[] = (ranking?.agencies ?? []).map((agency) => ({
    kind: "agency",
    label: agency.name,
    meta: [agency.location.label, agency.services[0]].filter(Boolean).join(" · "),
    href: `/agencies/${agency.slug}`,
    logoUrl: agency.logoUrl,
    haystack: agency.searchIndex,
  }));

  return [...cityItems, ...specialisms, ...agencies];
}
