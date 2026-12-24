import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  MapPin,
  Star,
  Trophy,
  Users,
} from "lucide-react";

import { siteConfig } from "@/lib/data/site";
import { pageMetadata } from "@/lib/metadata";
import {
  agencyProfileSlugs,
  getAgencyProfile,
  getFeaturedListicleAgencies,
} from "@/lib/listicle";
import { PageHeader } from "@/components/layout/page-header";
import { AgencyLogo } from "@/components/listicle/agency-card";
import { StatTile } from "@/components/stat-tile";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/container";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return agencyProfileSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const profile = getAgencyProfile(slug);
  if (!profile) return { title: "Agency not found" };

  const { agency } = profile;
  const kind = agency.tagline ? agency.tagline.charAt(0).toLowerCase() + agency.tagline.slice(1) : "web development agency";
  const facts = [
    agency.rating !== undefined
      ? `a ${agency.rating.toFixed(1)} Clutch rating${agency.reviews ? ` from ${agency.reviews} reviews` : ""}`
      : "",
    agency.teamSize ? `a team of ${agency.teamSize}` : "",
  ].filter(Boolean);
  const factLine = facts.join(" and ");

  return pageMetadata({
    title: `${agency.name}: UAE Web Development Agency Profile`,
    description: `${agency.name} is a ${kind} in ${agency.location.city || "UAE"}${factLine ? `, with ${factLine}` : ""}. See services and clients.`,
    path: `/agencies/${agency.slug}`,
    noindex: true,
    absoluteTitle: true,
  });
}

function Pills({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-foreground/85"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

const panel = "rounded-2xl border border-border bg-elevated p-6";

export default async function AgencyPage({ params }: PageProps) {
  const { slug } = await params;
  const profile = getAgencyProfile(slug);
  if (!profile) notFound();

  const { agency, placements } = profile;
  const best = placements[0];
  const website = agency.links.find((link) => link.key === "website" && link.active);
  // Every platform option always shows; each links only once its URL is on file.
  const shownLinks = agency.links;
  const clutch = agency.links.find((link) => link.key === "clutch" && link.active);
  const activeLinks = agency.links.filter((link) => link.active);
  const others = getFeaturedListicleAgencies(Number.MAX_SAFE_INTEGER)
    .filter((other) => other.slug !== agency.slug)
    .slice(0, 4);

  // Opening line, built only from fields on file.
  const facts = [
    agency.location.label ? `works from ${agency.location.label}` : "",
    agency.teamSize ? `has ${agency.teamSize} people` : "",
    agency.founded ? `was founded in ${agency.founded}` : "",
  ].filter(Boolean);
  const lead = [
    best
      ? `${agency.name} is ranked #${best.rank} of ${best.total} agencies for ${best.name}.`
      : "",
    facts.length
      ? `It ${facts.length > 1 ? `${facts.slice(0, -1).join(", ")} and ${facts[facts.length - 1]}` : facts[0]}.`
      : "",
    agency.rating !== undefined
      ? `It holds a ${agency.rating.toFixed(1)} rating on ${agency.ratingSource ?? "Clutch"}${
          agency.reviews ? ` from ${agency.reviews} reviews` : ""
        }.`
      : "",
  ]
    .filter(Boolean)
    .join(" ");

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: agency.name,
    description: agency.description || agency.tagline,
    url: website?.href,
    logo: agency.logoUrl ? `${siteConfig.url}${agency.logoUrl}` : undefined,
    foundingDate: agency.founded ? String(agency.founded) : undefined,
    address: agency.location.city
      ? {
          "@type": "PostalAddress",
          addressLocality: agency.location.city,
          addressRegion: agency.location.state || undefined,
          addressCountry: agency.location.country || undefined,
        }
      : undefined,
    sameAs: activeLinks.map((link) => link.href),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <PageHeader
        title={
          <span className="flex items-center gap-4 sm:gap-5">
            <AgencyLogo agency={agency} className="size-14 shrink-0 sm:size-16" />
            <span className="min-w-0">{agency.name}</span>
          </span>
        }
        description={lead || agency.tagline}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Agencies", href: "/agencies" },
          { label: agency.name },
        ]}
        actions={
          <>
            {website ? (
              <Button asChild size="lg">
                <a href={website.href} target="_blank" rel="noopener noreferrer">
                  Visit website
                  <ArrowUpRight />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </Button>
            ) : (
              <Button asChild size="lg" className="pointer-events-none">
                <span>
                  Visit website
                  <ArrowUpRight aria-hidden />
                </span>
              </Button>
            )}
            {clutch ? (
              <Button asChild size="lg" variant="outline">
                <a href={clutch.href} target="_blank" rel="noopener noreferrer">
                  Clutch profile
                  <ArrowUpRight />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </Button>
            ) : (
              <Button asChild size="lg" variant="outline" className="pointer-events-none">
                <span>
                  Clutch profile
                  <ArrowUpRight aria-hidden />
                </span>
              </Button>
            )}
          </>
        }
      >
        <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatTile
            icon={Trophy}
            label="Rank"
            value={best ? `#${best.rank}` : "Unranked"}
            hint={best ? `of ${best.total} in ${best.name}` : undefined}
          />
          <StatTile
            icon={Star}
            label={`${agency.ratingSource ?? "Clutch"} rating`}
            value={agency.rating !== undefined ? agency.rating.toFixed(1) : "Not rated"}
            hint={
              agency.rating !== undefined
                ? agency.reviews
                  ? `${agency.reviews} reviews`
                  : undefined
                : "Not yet rated"
            }
          />
          <StatTile
            icon={Users}
            label="Team size"
            value={agency.teamSize || "Not listed"}
            hint={agency.teamSize ? "people" : "Not published"}
          />
          <StatTile
            icon={CalendarDays}
            label="Founded"
            value={agency.founded ? String(agency.founded) : "Not listed"}
            hint={
              agency.founded
                ? `${new Date().getFullYear() - agency.founded} years in business`
                : "Not published"
            }
          />
        </dl>
      </PageHeader>

      <Section className="bg-background">
        <Container size="wide">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Main column */}
            <div className="flex flex-col gap-12 lg:col-span-8">
              <section aria-labelledby="about-heading">
                <h2 id="about-heading" className="text-xl font-semibold">
                  About {agency.name}
                </h2>
                {agency.tagline ? (
                  <p className="mt-3 text-base font-medium text-accent">{agency.tagline}</p>
                ) : null}
                {agency.description ? (
                  <p className="mt-4 max-w-[68ch] text-pretty text-lg leading-relaxed text-muted-foreground">
                    {agency.description}
                  </p>
                ) : null}
                {agency.location.label ? (
                  <p className="mt-5 inline-flex items-center gap-2 text-sm text-foreground">
                    <MapPin aria-hidden className="size-4 text-muted-foreground" />
                    Based in {agency.location.label}
                  </p>
                ) : null}
              </section>

              {agency.highlights.length > 0 ? (
                <section aria-labelledby="highlights-heading">
                  <h2 id="highlights-heading" className="text-xl font-semibold">
                    Highlights
                  </h2>
                  <ul className="mt-4 flex flex-col gap-3">
                    {agency.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-3 text-base text-foreground">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                          <Check aria-hidden className="size-3" />
                        </span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              {agency.services.length > 0 ? (
                <section aria-labelledby="services-heading">
                  <h2 id="services-heading" className="text-xl font-semibold">
                    Services
                  </h2>
                  <Pills items={agency.services} />
                </section>
              ) : null}

              {agency.industries.length > 0 ? (
                <section aria-labelledby="industries-heading">
                  <h2 id="industries-heading" className="text-xl font-semibold">
                    Industries
                  </h2>
                  <Pills items={agency.industries} />
                </section>
              ) : null}
            </div>

            {/* Sidebar */}
            <aside className="flex flex-col gap-5 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
              {placements.length > 0 ? (
                <section aria-labelledby="ranks-heading" className={panel}>
                  <h2 id="ranks-heading" className="text-lg font-semibold">
                    Where it ranks
                  </h2>
                  <ul className="mt-4 flex flex-col divide-y divide-border">
                    {placements.map((placement) => (
                      <li key={placement.href}>
                        <Link
                          href={placement.href}
                          className="group flex items-center gap-3 py-3 first:pt-0"
                        >
                          <span className="font-display text-2xl font-bold tabular-nums text-accent">
                            #{placement.rank}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-semibold text-foreground group-hover:text-accent">
                              {placement.name}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              of {placement.total} agencies
                            </span>
                          </span>
                          <ArrowRight
                            aria-hidden
                            className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              {shownLinks.length > 0 ? (
                <section aria-labelledby="links-heading" className={panel}>
                  <h2 id="links-heading" className="text-lg font-semibold">
                    Find {agency.name} online
                  </h2>
                  <ul className="mt-3 flex flex-col">
                    {shownLinks.map((link) => (
                      <li key={link.key}>
                        {link.active ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between gap-3 py-2 text-sm text-foreground hover:text-accent"
                        >
                          {link.label}
                          <ArrowUpRight
                            aria-hidden
                            className="size-4 text-muted-foreground group-hover:text-accent"
                          />
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                        ) : (
                          <span className="flex items-center justify-between gap-3 py-2 text-sm text-foreground">
                            {link.label}
                            <ArrowUpRight aria-hidden className="size-4 text-muted-foreground" />
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

            </aside>
          </div>

          {others.length > 0 ? (
            <section aria-labelledby="others-heading" className="mt-20">
              <div className="flex items-baseline justify-between gap-4">
                <h2 id="others-heading" className="text-3xl font-bold leading-[1.1] tracking-display sm:text-4xl">
                  Other top agencies
                </h2>
                <Link
                  href="/agencies"
                  className="font-display text-sm font-semibold text-foreground underline decoration-cta decoration-2 underline-offset-[6px] hover:text-accent"
                >
                  All agencies
                </Link>
              </div>
              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {others.map((other) => (
                  <li key={other.slug}>
                    <Link
                      href={`/agencies/${other.slug}`}
                      className="group flex h-full items-center gap-3.5 rounded-2xl border border-border bg-elevated p-3.5 transition-[border-color,box-shadow] duration-150 hover:border-border-strong hover:shadow-card"
                    >
                      <AgencyLogo agency={other} className="size-11 shrink-0" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-foreground group-hover:text-accent">
                          {other.name}
                        </span>
                        {other.location.city ? (
                          <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                            {other.location.city}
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
