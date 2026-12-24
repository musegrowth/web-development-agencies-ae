import { pageMetadata } from "@/lib/metadata";
import { rankingYear } from "@/lib/data/site";
import { serviceStats } from "@/lib/directory";
import { getFeaturedListicleAgencies } from "@/lib/listicle";
import { PageHeader } from "@/components/layout/page-header";
import { CityNav } from "@/components/listicle/city-nav";
import { AgenciesBrowser } from "@/components/agencies-browser";
import { Container, Section } from "@/components/ui/container";

export const metadata = pageMetadata({
  title: `Top Web Development Agencies in UAE ${rankingYear}`,
  absoluteTitle: true,
  description:
    "Every UAE web development agency we list, highest score first. Filter by service, industry, team size and emirate, then open any agency's profile.",
  path: "/agencies",
});

export default function AgenciesPage() {
  const agencies = getFeaturedListicleAgencies(Number.MAX_SAFE_INTEGER);
  const stats = serviceStats(agencies);

  const sentences = [`Every agency we list, highest score first.`];
  if (stats.rated > 0 && stats.medianRating !== undefined) {
    sentences.push(
      `${stats.rated} of the ${stats.total} carry a Clutch rating (median ${stats.medianRating.toFixed(1)} across ${stats.reviews.toLocaleString()} reviews)${
        stats.topCountry
          ? `, and ${stats.topCountry.count} are based in ${/^United /.test(stats.topCountry.label) ? "the " : ""}${stats.topCountry.label}`
          : ""
      }.`,
    );
  }
  sentences.push("Filters run in your browser, and nothing here is sponsored.");

  return (
    <>
      <PageHeader
        title={`Top Web Development Agencies in UAE ${rankingYear}`}
        description={sentences.join(" ")}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Agencies" }]}
        className="pb-20 sm:pb-24"
      >
        <CityNav />
      </PageHeader>

      <Section className="bg-background pt-0 sm:pt-0 lg:pt-0">
        <Container size="wide">
          <AgenciesBrowser agencies={agencies} />
        </Container>
      </Section>
    </>
  );
}
