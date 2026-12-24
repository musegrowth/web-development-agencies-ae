import { siteConfig } from "@/lib/data/site";
import { methodologyUpdated } from "@/lib/data/methodology";
import {
  cityPages,
  listicleDataUpdated,
  listicleUpdated,
  publishedListicleSlugs,
} from "@/lib/listicle";

/*
 * `lastmod` is only given where we know when the content really changed:
 * pages built from listicles.json use its `updated` date, the method page
 * uses its revision date. Pages with no tracked date leave it
 * out, which is better than a date that moves on every deploy.
 */
/** Every indexable page, for /sitemap.xml. */
export function sitemapEntries(): { url: string; lastModified?: Date }[] {
  const data = listicleDataUpdated();

  const pages: { route: string; updated?: Date }[] = [
    // These list agencies, so they change when the agency data does.
    { route: "", updated: data },
    { route: "/categories", updated: data },
    { route: "/agencies", updated: data },
    { route: "/categories/services" },
    { route: "/how-we-rank", updated: new Date(methodologyUpdated) },
    { route: "/list-your-agency" },
    { route: "/sitemap" },
    ...publishedListicleSlugs().map((slug) => ({
      route: `/categories/${slug}`,
      updated: listicleUpdated(slug),
    })),
    ...cityPages().map(({ slug, city }) => ({
      route: `/categories/${slug}/${city.slug}`,
      updated: listicleUpdated(slug),
    })),
  ];

  return pages.map(({ route, updated }) => ({
    url: `${siteConfig.url}${route}`,
    ...(updated ? { lastModified: updated } : {}),
  }));
}
