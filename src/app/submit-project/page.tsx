import { BadgeCheck, Clock, Lock, Users } from "lucide-react";

import { pageMetadata } from "@/lib/metadata";
import { categories } from "@/lib/data/categories";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectBriefForm } from "@/components/project-brief-form";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export const metadata = pageMetadata({
  title: "Submit a Project",
  description:
    "Submit one project brief and receive a matched shortlist of UAE web development agencies with verification notes within two business days. Free for buyers.",
  path: "/submit-project",
  noindex: true,
});

const assurances = [
  {
    title: "Reviewed by an editor",
    description:
      "A person reads your brief and matches it manually. No automated lead blasting.",
    icon: Users,
  },
  {
    title: "Two business days",
    description:
      "Shortlists arrive with notes on why each agency fits your brief.",
    icon: Clock,
  },
  {
    title: "You approve first",
    description:
      "Nothing reaches an agency until you approve the shortlist.",
    icon: Lock,
  },
  {
    title: "Always free for buyers",
    description:
      "No fee, no commission, and no effect on how agencies are ranked.",
    icon: BadgeCheck,
  },
];

export default function SubmitProjectPage() {
  return (
    <>
      <PageHeader
        title="Tell us what you need built"
        description="One brief, one review by our editors, and a matched shortlist of UAE web development agencies with notes on each one."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Submit a Project" }]}
      />

      <Section className="bg-background">
        <Container size="wide">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-12">
            <ProjectBriefForm />

            <aside className="flex flex-col gap-4 lg:sticky lg:top-28 lg:self-start">
              {assurances.map((item, index) => (
                <Reveal
                  key={item.title}
                  delay={index * 0.08}
                  className="flex gap-3.5 rounded-2xl border border-border bg-elevated p-5"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-surface text-foreground">
                    <item.icon className="size-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}

              <Reveal
                delay={0.32}
                className="rounded-2xl border border-border bg-surface p-5"
              >
                <p className="font-display text-3xl font-bold text-foreground">
                  {categories.length}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  web development services you can brief, from company
                  websites to custom web apps. Agencies are added as our editors verify them.
                </p>
              </Reveal>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
