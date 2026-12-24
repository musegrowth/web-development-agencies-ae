import { BadgeCheck, Ban, UserCheck, type LucideIcon } from "lucide-react";

import { getFeaturedListicleAgencies } from "@/lib/listicle";
import { trustSignals } from "@/lib/data/site";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { CityNav } from "@/components/listicle/city-nav";
import { FeaturedAgenciesGrid } from "@/components/sections/featured-agencies-grid";

const trustIcons: Record<(typeof trustSignals)[number], LucideIcon> = {
  "No pay-to-play": Ban,
  "Human-curated": UserCheck,
  "Ratings from Clutch": BadgeCheck,
};

export function FeaturedAgencies() {
  const agencies = getFeaturedListicleAgencies(6);
  if (agencies.length === 0) return null;

  return (
    <Section className="bg-background">
      <Container size="wide">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            title="Featured agencies"
            description="The six highest-scoring web development agencies in the directory. Pick a city to see the full list for it."
          >
            <ul className="flex flex-wrap items-center gap-2.5">
              {trustSignals.map((signal) => {
                const Icon = trustIcons[signal];
                return (
                  <li
                    key={signal}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-elevated py-1.5 pl-1.5 pr-3.5 text-sm font-semibold text-foreground shadow-soft"
                  >
                    <span className="grid size-6 place-items-center rounded-full bg-accent text-accent-foreground">
                      <Icon aria-hidden className="size-3.5" />
                    </span>
                    {signal}
                  </li>
                );
              })}
            </ul>
          </SectionHeading>
        </div>

        <CityNav className="mt-8" />

        <FeaturedAgenciesGrid agencies={agencies} />
      </Container>
    </Section>
  );
}
