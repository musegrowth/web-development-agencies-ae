import Link from "next/link";

import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/container";
import { categories, type CategoryGroup } from "@/lib/data/categories";
import { cityPages, publishedListicleSlugs } from "@/lib/listicle";

export const metadata = pageMetadata({
  title: "Sitemap",
  description: `Every page on Web Development Agencies AE in one list: rankings for UAE, Dubai and Abu Dhabi, ${categories.length} web development services, and how we score.`,
  path: "/sitemap",
});

type SitemapLink = { label: string; href: string };

/*
 * Lists only pages that search engines may index. Keep it in step with
 * src/app/sitemap.ts: agency profiles, forms and legal pages are noindex
 * and stay off this page.
 */
const GROUP_ORDER: CategoryGroup[] = ["Web Development", "eCommerce & CMS", "Web Applications"];

export default function SitemapPage() {
  const published = new Set(publishedListicleSlugs());

  const sections: { title: string; links: SitemapLink[] }[] = [
    { title: "Home", links: [{ label: "Home", href: "/" }] },
    {
      title: "Rankings",
      links: [
        { label: "All Agencies", href: "/agencies" },
        { label: "All Categories", href: "/categories" },
        { label: "All Services", href: "/categories/services" },
      ],
    },
    {
      title: "Agencies by City",
      links: cityPages().map(({ slug, city }) => ({
        label: `Web Development Companies in ${city.name}`,
        href: `/categories/${slug}/${city.slug}`,
      })),
    },
    ...GROUP_ORDER.map((group) => ({
      title: `${group} Agencies`,
      links: categories
        .filter((category) => category.group === group && published.has(category.slug))
        .map((category) => ({
          label: `${category.name} Agencies`,
          href: `/categories/${category.slug}`,
        })),
    })).filter((section) => section.links.length > 0),
    {
      title: "About",
      links: [
        { label: "How We Rank", href: "/how-we-rank" },
        { label: "List Your Agency", href: "/list-your-agency" },
      ],
    },
  ];

  return (
    <section className="pb-24 pt-32 sm:pb-28 sm:pt-40">
      <Container size="wide">
        <h1 className="text-5xl font-bold leading-[1.1] tracking-display text-foreground sm:text-6xl">
          Sitemap
        </h1>

        <div className="mt-12 flex flex-col gap-12">
          {sections.map((section) => (
            <nav key={section.title} aria-labelledby={`sitemap-${slug(section.title)}`}>
              <h2
                id={`sitemap-${slug(section.title)}`}
                className="text-3xl font-bold leading-[1.15] tracking-display text-foreground sm:text-4xl"
              >
                {section.title}
              </h2>
              <ul className="mt-5 flex list-disc flex-col gap-3 pl-9 marker:text-muted-foreground">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-base text-muted-foreground transition-colors duration-150 hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </Container>
    </section>
  );
}

function slug(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
