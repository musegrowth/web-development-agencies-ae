import { pageMetadata } from "@/lib/metadata";
import { getFeaturedListicleAgencies } from "@/lib/listicle";
import { PageHeader } from "@/components/layout/page-header";
import { CityNav } from "@/components/listicle/city-nav";
import { AgenciesBrowser } from "@/components/agencies-browser";
import { Container, Section } from "@/components/ui/container";

export const metadata = pageMetadata({
  title: "All Web Development Agencies in UAE: Compare and Filter",
  absoluteTitle: true,
  description:
    "See every web development agency we list in UAE, highest score first. Filter by service, industry, team size or emirate, then compare rates and reviews.",
  path: "/agencies",
});

export default function AgenciesPage() {
  const agencies = getFeaturedListicleAgencies(Number.MAX_SAFE_INTEGER);

  return (
    <>
      <PageHeader
        title="All web development agencies in UAE"
        description={`All ${agencies.length} agencies we list, highest score first. Nothing here is sponsored.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Agencies" }]}
        compact
        className="pb-14 sm:pb-16"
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
