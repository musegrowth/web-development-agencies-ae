import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  BadgeCheck,
  Building2,
  CalendarDays,
  MapPin,
  Star,
  Users,
} from "lucide-react";

import { siteConfig } from "@/lib/data/site";
import { pageMetadata } from "@/lib/metadata";
import { getCategory } from "@/lib/data/categories";
import { listNames, serviceStats } from "@/lib/directory";
import {
  getListicle,
  getRelatedListicles,
  publishedListicleSlugs,
} from "@/lib/listicle";
import { PageHeader } from "@/components/layout/page-header";
import { ListicleExplorer } from "@/components/listicle/listicle-explorer";
import { ReadmeSection } from "@/components/listicle/readme-section";
import { RelatedListicles } from "@/components/listicle/related-listicles";
import { SummarizeWithChatGPT } from "@/components/listicle/summarize-with-chatgpt";
import { CTA } from "@/components/sections/cta";
import { FAQ } from "@/components/sections/faq";
import { Container, Section } from "@/components/ui/container";
import { StatTile } from "@/components/stat-tile";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return publishedListicleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const listicle = getListicle(slug);

  if (!listicle) return { title: "Category not found" };

  return pageMetadata({
    title: listicle.metaTitle,
    description: listicle.metaDescription,
    path: `/categories/${listicle.slug}`,
    // A title that already names the brand skips the "| brand" suffix.
    absoluteTitle: listicle.metaTitle.includes(siteConfig.name),
  });
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const listicle = getListicle(slug);

  if (!listicle) notFound();

  const category = getCategory(slug);
  const related = getRelatedListicles(listicle);
  const stats = serviceStats(listicle.agencies);
  const top = [...listicle.agencies]
    .sort((a, b) => a.rank - b.rank)
    .slice(0, 3)
    .map((agency) => agency.name);
  const intro = listicle.subheading || listicle.description;
  const lead =
    top.length > 1
      ? `${intro} First is ${top[0]}, followed by ${listNames(top.slice(1))}.`
      : intro;
  const pageUrl = `${siteConfig.url}/categories/${listicle.slug}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: listicle.heading,
        description: listicle.metaDescription,
        numberOfItems: listicle.agencies.length,
        itemListElement: listicle.agencies.slice(0, 50).map((agency) => ({
          "@type": "ListItem",
          position: agency.rank,
          name: agency.name,
          ...(agency.profileHref
            ? {
                url: agency.profileExternal
                  ? agency.profileHref
                  : `${siteConfig.url}${agency.profileHref}`,
              }
            : {}),
        })),
      },
      ...(listicle.faqs.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: listicle.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <PageHeader
        title={listicle.heading}
        description={lead}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Categories", href: "/categories" },
          { label: "Services", href: "/categories/services" },
          { label: listicle.name },
        ]}
        className="pb-10 sm:pb-12"
      >
        {stats.total > 0 ? (
          <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatTile
              icon={Building2}
              label="Ranked agencies"
              value={String(stats.total)}
              hint={
                listicle.updated ? `Updated ${listicle.updated}` : undefined
              }
            />
            <StatTile
              icon={Star}
              label="Median Clutch rating"
              value={
                stats.medianRating !== undefined
                  ? stats.medianRating.toFixed(1)
                  : "Not rated"
              }
              hint={
                stats.rated > 0
                  ? `${stats.rated} rated, ${stats.reviews.toLocaleString()} reviews`
                  : "No ratings yet"
              }
            />
            <StatTile
              icon={Users}
              label="Most common team size"
              value={stats.topTeamSize?.label ?? "Not listed"}
              hint={
                stats.topTeamSize
                  ? `${stats.topTeamSize.count} of ${stats.total}`
                  : undefined
              }
            />
            <StatTile
              icon={MapPin}
              label="Most common base"
              value={stats.topCity?.label ?? "Not listed"}
              hint={
                stats.topCity
                  ? `${stats.topCity.count} of ${stats.total}`
                  : undefined
              }
            />
          </dl>
        ) : (
          <div className="flex flex-wrap items-center gap-2.5">
            {category ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-elevated px-3.5 py-2 text-sm text-foreground">
                <category.icon className="size-4 text-accent" />
                {listicle.categoryName}
              </span>
            ) : null}
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-elevated px-3.5 py-2 text-sm text-muted-foreground">
              <Users className="size-4" />
              {listicle.facets.total > 0 ? (
                <>
                  <span className="font-medium text-foreground">
                    {listicle.facets.total}
                  </span>
                  {listicle.facets.total === 1 ? "agency" : "agencies"} listed
                </>
              ) : (
                "Ranking in progress"
              )}
            </span>
            {listicle.facets.verified ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-success/25 bg-success-soft px-3.5 py-2 text-sm text-success">
                <BadgeCheck className="size-4" />
                {listicle.facets.verified} verified
              </span>
            ) : null}
            {listicle.updated ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-elevated px-3.5 py-2 text-sm text-muted-foreground">
                <CalendarDays className="size-4" />
                Updated {listicle.updated}
              </span>
            ) : null}
          </div>
        )}
      </PageHeader>

      {/* Navigation + filters + ranked grid --------------------------------- */}
      <Section className="bg-background pb-12 pt-8 sm:pb-14 sm:pt-10 lg:pb-16 lg:pt-12">
        <Container size="wide">
          <ListicleExplorer listicle={listicle} />
        </Container>
      </Section>

      {/* README + assistant summary + related sub-categories ---------------- */}
      <Section className="border-t border-border bg-surface py-14 sm:py-16 lg:py-20">
        <Container size="wide">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-8">
            <div className="flex flex-col gap-6">
              {listicle.readme ? (
                <ReadmeSection readme={listicle.readme} />
              ) : null}
              <SummarizeWithChatGPT
                prompt={listicle.summarizePrompt}
                url={pageUrl}
              />
            </div>

            <div className="lg:sticky lg:top-24 lg:self-start">
              <RelatedListicles
                categoryName={listicle.categoryName}
                items={related}
              />
            </div>
          </div>
        </Container>
      </Section>

      <FAQ
        items={listicle.faqs}
        title={`${listicle.name} Agency FAQ`}
        description={`What teams ask before they shortlist ${listicle.name} partners.`}
      />

      <CTA
        title={`Compare ${listicle.name} partners on evidence`}
        description="See every listed agency with its rates and reviews, or read how the order is decided."
        primary={{ label: "Browse all agencies", href: "/agencies" }}
        secondary={{ label: "How we rank", href: "/how-we-rank" }}
      />
    </>
  );
}
