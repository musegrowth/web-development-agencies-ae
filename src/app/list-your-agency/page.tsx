import Link from "next/link";
import {
  ArrowRight,
  Check,
  FileCheck2,
  Inbox,
  ShieldCheck,
  TrendingUp,
  X,
} from "lucide-react";

import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/layout/page-header";
import { FAQ } from "@/components/sections/faq";
import { CTA } from "@/components/sections/cta";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";

export const metadata = pageMetadata({
  title: "List Your Web Development Agency in UAE for Free",
  description:
    "Apply to list your web development agency in our UAE directory. Listing is free, an editor reviews every application, and positions are not for sale.",
  path: "/list-your-agency",
});

const benefits = [
  {
    title: "Qualified project briefs",
    description:
      "Briefs arrive with scope, budget range, and timeline attached, reviewed by an editor and approved by the buyer before they reach you.",
    icon: Inbox,
  },
  {
    title: "A credential that means something",
    description:
      "Verified status is earned through a trade licence check, an editor’s review of your live websites, and reference calls.",
    icon: ShieldCheck,
  },
  {
    title: "Ranking you can actually influence",
    description:
      "Improve your score by publishing stronger case studies and evidence, not by increasing spend. The model is published in full.",
    icon: TrendingUp,
  },
];

const requirements = [
  "At least two years of continuous trading as a web development agency",
  "Three or more live websites or web apps we can open",
  "Two client references willing to take a call",
  "A valid UAE trade licence, mainland or free zone",
  "Public, accurate service and pricing information",
];

const notAccepted = [
  "Freelancers and single-person consultancies",
  "Lead resellers and white-label brokers",
  "Agencies that serve UAE only from abroad",
  "Agencies unwilling to provide client references",
];

const process = [
  {
    step: "01",
    title: "Apply",
    description:
      "Submit your agency details, services, live websites, and two client references. Takes about fifteen minutes.",
  },
  {
    step: "02",
    title: "Verification",
    description:
      "Our editors check your trade licence, open your live websites, and call your references directly.",
  },
  {
    step: "03",
    title: "Scoring",
    description:
      "You’re scored on the four published pillars and placed in the relevant service lists.",
  },
  {
    step: "04",
    title: "Live listing",
    description:
      "Your profile publishes with verification badges, and re-verifies every 90 days automatically.",
  },
];

const agencyFaq = [
  {
    question: "How long does verification take?",
    answer:
      "Most applications complete in 10 to 15 business days, with reference calls being the usual bottleneck. Agencies that supply reachable references and complete documentation upfront tend to finish in under a week.",
  },
  {
    question: "What happens if we fail verification?",
    answer:
      "You’ll receive a written explanation of which checks failed and what evidence would satisfy them. You can reapply after 60 days.",
  },
  {
    question: "Can we remove our listing?",
    answer:
      "At any time, with no notice period. Send a request from a company domain email and the profile is removed within one business day.",
  },
];

export default function ListYourAgencyPage() {
  return (
    <>
      <PageHeader
        title="Get listed where UAE companies look for web developers"
        description="Web Development Agencies AE lists web development agencies based in UAE. Listing is free, positions cannot be bought, and every application is read by an editor."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "List Your Agency" }]}
        actions={
          <>
            <Button asChild size="lg">
              <Link href="/contact">
                Start your application
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/how-we-rank">Our Methodology</Link>
            </Button>
          </>
        }
      />

      <Section className="bg-background">
        <Container size="wide">
          <Stagger
            stagger={0.08}
            className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5"
          >
            {benefits.map((benefit) => (
              <StaggerItem
                key={benefit.title}
                className="group flex h-full flex-col rounded-2xl border border-border bg-elevated p-6 transition duration-300 hover:-translate-y-1 hover:border-border-strong hover:shadow-card sm:rounded-3xl"
              >
                <span className="grid size-11 place-items-center rounded-xl border border-border bg-surface text-foreground transition-colors duration-300 group-hover:border-accent/40 group-hover:bg-accent-soft group-hover:text-accent-soft-foreground">
                  <benefit.icon className="size-5" />
                </span>
                <h2 className="mt-5 text-lg font-semibold text-foreground">
                  {benefit.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <Section className="border-y border-border bg-surface">
        <Container size="wide">
          <SectionHeading
            align="left"
            title="Four steps to a verified listing"
            description="Not every application is accepted. Here’s exactly what happens to yours."
          />

          <Stagger
            stagger={0.08}
            className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
          >
            {process.map((item) => (
              <StaggerItem
                key={item.step}
                className="flex h-full flex-col rounded-2xl border border-border bg-elevated p-6 sm:rounded-3xl"
              >
                <span className="grid size-9 place-items-center rounded-xl bg-primary font-display text-xs font-bold text-primary-foreground">
                  {item.step}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <Section className="bg-background">
        <Container size="wide">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Reveal className="rounded-2xl border border-border bg-elevated p-6 sm:rounded-3xl sm:p-8">
              <span className="grid size-11 place-items-center rounded-xl bg-success-soft text-success">
                <FileCheck2 className="size-5" />
              </span>
              <h2 className="mt-5 text-lg font-semibold text-foreground">
                What we require
              </h2>
              <ul className="mt-5 flex flex-col gap-3">
                {requirements.map((requirement) => (
                  <li key={requirement} className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-success-soft text-success">
                      <Check className="size-2.5" />
                    </span>
                    <span className="text-sm leading-relaxed text-muted-foreground">
                      {requirement}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal
              delay={0.1}
              className="rounded-2xl border border-border bg-surface p-6 sm:rounded-3xl sm:p-8"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-background text-muted-foreground">
                <X className="size-5" />
              </span>
              <h2 className="mt-5 text-lg font-semibold text-foreground">
                What we don’t list
              </h2>
              <ul className="mt-5 flex flex-col gap-3">
                {notAccepted.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground">
                      <X className="size-2.5" />
                    </span>
                    <span className="text-sm leading-relaxed text-muted-foreground">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground">
                These exclusions exist because buyers want confidence that every
                listed agency did the work it shows and can staff their
                project.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      <FAQ
        items={agencyFaq}
        className="bg-background pt-0 sm:pt-0 lg:pt-0"
        banner={{
          title: "Questions about getting listed?",
          description:
            "Ask us about listing your agency, the evidence we check, or how rankings work. An editor will reply.",
        }}
      />

      <CTA
        title="Apply to join the directory"
        description="Submit your agency for verification. If the evidence holds up, your listing publishes with the badges to prove it."
        primary={{ label: "Start your application", href: "/contact" }}
        secondary={{ label: "Our Methodology", href: "/how-we-rank" }}
      />
    </>
  );
}
