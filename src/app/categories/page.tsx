import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

import { pageMetadata } from "@/lib/metadata";
import { categories } from "@/lib/data/categories";
import { getFeaturedListicleAgencies } from "@/lib/listicle";
import { serviceHref, servicesByGroup } from "@/lib/directory";
import { PageHeader } from "@/components/layout/page-header";
import { AgencyLogo } from "@/components/listicle/agency-card";
import { CategoryCard } from "@/components/category-card";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/container";

export const metadata = pageMetadata({
  title: "Web Development Services in UAE: Browse by Category",
  description: `Browse ${categories.length} web development services in UAE, from company websites and Shopify stores to SaaS and Laravel, or find an agency by name from A to Z.`,
  path: "/categories",
});

const groupId = (group: string) =>
  group.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function DirectoryPage() {
  const groups = servicesByGroup();
  const agencies = getFeaturedListicleAgencies(500).sort((a, b) =>
    a.name.localeCompare(b.name),
  );

  return (
    <>
      <PageHeader
        title="Web Development Agency Categories"
        description={`${categories.length} web development services in three groups, plus every listed UAE agency from A to Z.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Categories" }]}
      >
        {/* Group shortcuts on the left, the full service list on the right of the same row. */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Jump to a group">
            <ul className="flex flex-wrap gap-2">
              {groups.map(({ group, services }) => (
                <li key={group}>
                  <a
                    href={`#${groupId(group)}`}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-elevated px-3.5 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    {group}
                    <span className="text-xs tabular-nums text-muted-foreground">
                      {services.length}
                    </span>
                  </a>
                </li>
              ))}
              {agencies.length > 0 ? (
                <li>
                  <a
                    href="#agencies"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-elevated px-3.5 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    Agencies
                    <span className="text-xs tabular-nums text-muted-foreground">
                      {agencies.length}
                    </span>
                  </a>
                </li>
              ) : null}
            </ul>
          </nav>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="shrink-0 self-start sm:self-auto"
          >
            <Link href="/categories/services">
              All services
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </PageHeader>

      <Section className="bg-background">
        <Container size="wide" className="flex flex-col gap-16">
          {groups.map(({ group, services }) => (
            <section
              key={group}
              id={groupId(group)}
              aria-labelledby={`${groupId(group)}-heading`}
              className="scroll-mt-28"
            >
              <div className="flex items-baseline justify-between gap-4 border-b border-border pb-4">
                <h2
                  id={`${groupId(group)}-heading`}
                  className="text-3xl font-bold leading-[1.1] tracking-display sm:text-4xl"
                >
                  {group}
                </h2>
                <span className="text-sm text-muted-foreground">
                  {services.length} services
                </span>
              </div>
              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {services.map((category) => (
                  <li key={category.slug}>
                    <CategoryCard
                      category={category}
                      href={serviceHref(category.slug)}
                    />
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {agencies.length > 0 ? (
            <section
              id="agencies"
              aria-labelledby="agencies-heading"
              className="scroll-mt-28"
            >
              <div className="flex items-baseline justify-between gap-4 border-b border-border pb-4">
                <h2
                  id="agencies-heading"
                  className="text-3xl font-bold leading-[1.1] tracking-display sm:text-4xl"
                >
                  Agencies A–Z
                </h2>
                <Link
                  href="/agencies"
                  className="group inline-flex items-center gap-1 font-display text-sm font-semibold text-foreground underline decoration-cta decoration-2 underline-offset-[6px] hover:text-accent"
                >
                  All agencies
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {agencies.map((agency) => (
                  <li key={agency.slug}>
                    <Link
                      href={`/agencies/${agency.slug}`}
                      className="group flex h-full items-center gap-3.5 rounded-2xl border border-border bg-elevated p-3.5 transition-[border-color,box-shadow] duration-150 hover:border-border-strong hover:shadow-card"
                    >
                      <AgencyLogo
                        agency={agency}
                        className="size-11 shrink-0"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-foreground transition-colors group-hover:text-accent">
                          {agency.name}
                        </span>
                        {agency.location.city ? (
                          <span className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                            <MapPin aria-hidden className="size-3" />
                            {agency.location.city}
                          </span>
                        ) : null}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </Container>
      </Section>
    </>
  );
}
