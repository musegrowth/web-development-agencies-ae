import * as React from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/data/site";
import { pageMetadata } from "@/lib/metadata";
import {
  commitments,
  methodologyFaqs,
  methodologyUpdated,
  pillars,
  POINTS_PER_PILLAR,
  process,
  scoreBands,
  specialisms,
} from "@/lib/data/methodology";
import { FAQ } from "@/components/sections/faq";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata = pageMetadata({
  title: "How We Rank Web Development Agencies",
  description:
    "How UAE web development agencies are ordered today, the four-pillar scoring method we will apply next, the evidence we accept, and how to request a correction.",
  path: "/how-we-rank",
});

const toc = [
  { id: "pillars", label: "What we score every agency on", hint: "Build quality, process, results and team depth" },
  { id: "excluded", label: "What doesn’t count toward a score", hint: "Evidence we ignore on every pillar" },
  { id: "verification", label: "How we check an agency before scoring it", hint: "The four steps every agency goes through" },
  { id: "specialisms", label: "What we look for in each service", hint: "Websites, Arabic, stores, web apps and maintenance" },
  { id: "scores", label: "What each score means", hint: "Score bands, rounding and how ties are broken" },
  { id: "independence", label: "Why rankings can’t be bought", hint: "Free listings, no paid placements, connections disclosed" },
];

const pad = (n: number) => String(n).padStart(2, "0");

/* -------------------------------------------------------------------------- */
/*  Building blocks                                                           */
/* -------------------------------------------------------------------------- */

/** A paragraph that starts dark and fades to grey: the first clause is the point, the rest is support. */
function Lead({ lead, rest, className }: { lead: string; rest?: string; className?: string }) {
  return (
    <p className={cn("max-w-xl text-base leading-relaxed sm:text-lg", className)}>
      <span className="text-foreground">{lead}</span>
      {rest ? <span className="text-muted-foreground"> {rest}</span> : null}
    </p>
  );
}

/** The section's headline number, boxed with its label so it reads as one fact about the section. */
function KeyFact({ value, label }: { value: string; label: string }) {
  return (
    <p className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-border bg-surface p-6 sm:p-8">
      <span className="font-display text-7xl font-normal leading-[0.85] tracking-[-0.05em] tabular-nums text-accent sm:text-8xl">
        {value}
      </span>
      <span className="text-base leading-snug text-foreground">{label}</span>
    </p>
  );
}

/** One section of the method: part number, heading and explanation read top to bottom, with its key fact alongside. */
function Chapter({
  id,
  figure,
  figureLabel,
  title,
  lead,
  rest,
  aside,
  children,
}: {
  id: string;
  figure: string;
  figureLabel: string;
  title: string;
  lead: string;
  rest?: string;
  aside?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const part = toc.findIndex((item) => item.id === id) + 1;

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 border-t border-border py-20 sm:py-28">
      <Container size="wide">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          <div className="lg:col-span-8">
            {part > 0 ? (
              <p className="font-display text-sm font-semibold tabular-nums text-accent">
                Part {part} of {toc.length}
              </p>
            ) : null}
            <h2
              id={`${id}-title`}
              className="mt-3 max-w-3xl text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-foreground sm:text-5xl"
            >
              {title}
            </h2>
            <Lead lead={lead} rest={rest} className="mt-6 max-w-2xl" />
          </div>
          <div className="lg:col-span-4">
            <KeyFact value={figure} label={figureLabel} />
          </div>
        </div>
        {aside ? <div className="mt-12">{aside}</div> : null}
        {children ? <div className="mt-16 sm:mt-20">{children}</div> : null}
      </Container>
    </section>
  );
}

/** Rows that line up with the chapter grid: a name in the figure column, detail in the text column. */
function Row({ name, meta, children }: { name: React.ReactNode; meta?: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-4 border-t border-border py-8 lg:grid-cols-12 lg:gap-8 sm:py-10">
      <div className="lg:col-span-3 lg:pr-6">
        <h3 className="text-2xl font-medium tracking-[-0.02em] text-foreground">{name}</h3>
        {meta ? <p className="mt-1 text-sm text-muted-foreground">{meta}</p> : null}
      </div>
      <div className="lg:col-span-9 lg:col-start-4 lg:pl-6">{children}</div>
    </div>
  );
}

/** Green bullets for what scores, grey for what never does. */
function Checklist({ items, tone }: { items: string[]; tone: "yes" | "no" }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li
          key={item}
          className={cn(
            "flex items-start gap-3 text-sm leading-relaxed",
            tone === "yes" ? "text-foreground" : "text-muted-foreground",
          )}
        >
          <span
            aria-hidden
            className={cn(
              "mt-[0.5625rem] size-1.5 shrink-0 rounded-full",
              tone === "yes" ? "bg-accent" : "bg-border-strong",
            )}
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Source names, shown as tags because they are places we look, not statements. */
function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function PanelHeading({
  title,
  hint,
  count,
  className,
}: {
  title: string;
  hint?: string;
  count?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-5", className)}>
      <div className="flex items-center justify-between gap-3">
        <h4 className="text-sm font-semibold text-foreground">{title}</h4>
        {count ? <span className="text-xs tabular-nums text-muted-foreground">{count}</span> : null}
      </div>
      {hint ? <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

/** The 100-point line, cut into equal pillars: shows the weighting at a glance. */
function Rubric({ total }: { total: number }) {
  return (
    <figure>
      <div
        role="img"
        aria-label={`${total}-point rubric: ${pillars.map((p) => `${p.name} ${POINTS_PER_PILLAR} points`).join(", ")}`}
        className="grid gap-1"
        style={{ gridTemplateColumns: `repeat(${pillars.length}, minmax(0, 1fr))` }}
      >
        {pillars.map((pillar, index) => (
          <div key={pillar.key}>
            <div className={cn("h-2", index % 2 === 0 ? "bg-primary" : "bg-primary/35")} />
            <p className="mt-3 text-xs font-medium text-foreground sm:text-sm">{pillar.name}</p>
            <p className="text-xs tabular-nums sm:text-sm text-muted-foreground">
              {index * POINTS_PER_PILLAR} to {(index + 1) * POINTS_PER_PILLAR}
            </p>
          </div>
        ))}
      </div>
    </figure>
  );
}

/** A 5 to 10 ruler with each band laid on it, and a pin where the example total lands. */
const RULER_MIN = 5;
const RULER_MAX = 10;
const toPercent = (value: number) => ((value - RULER_MIN) / (RULER_MAX - RULER_MIN)) * 100;

function ScoreRuler({ example }: { example: number }) {
  // Lowest band first, so the ruler reads left to right like any scale.
  const bands = [...scoreBands].reverse();
  const strength = [0, 0.3, 0.55, 0.8, 1];
  const exampleLabel =
    bands[Math.min(bands.length - 1, Math.max(0, Math.floor(example - RULER_MIN)))]?.label ?? "";
  const fill = (index: number) =>
    `color-mix(in oklab, var(--primary) ${(strength[index] ?? 1) * 100}%, var(--surface-2))`;
  // Tenths of a point: i counts them, so whole and half points are exact.
  const ticks = Array.from({ length: (RULER_MAX - RULER_MIN) * 10 + 1 }, (_, i) => i);

  return (
    <figure>
      <div
        role="img"
        aria-label={`Score scale from ${RULER_MIN} to ${RULER_MAX}: ${bands.map((b) => `${b.range} ${b.label}`).join(", ")}. An example total of ${example} falls in ${exampleLabel}.`}
      >
        {/* Pin and bands */}
        <div className="relative pt-12">
          <div
            aria-hidden
            className="absolute bottom-0 top-0 z-10 flex -translate-x-1/2 flex-col items-center"
            style={{ left: `${toPercent(example)}%` }}
          >
            <span className="whitespace-nowrap rounded-full bg-foreground px-3 py-1 font-display text-xs font-semibold tabular-nums text-background">
              {example} lands in {exampleLabel}
            </span>
            <span className="w-0.5 flex-1 bg-foreground" />
          </div>

          <div className="grid h-12 grid-cols-5 gap-1 sm:h-14">
            {bands.map((band, index) => (
              <div
                key={band.label}
                className="relative overflow-hidden first:rounded-l-xl last:rounded-r-xl"
                style={
                  index === 0
                    ? {
                        backgroundColor: "var(--surface-2)",
                        backgroundImage:
                          "repeating-linear-gradient(135deg, var(--border-strong) 0 1px, transparent 1px 7px)",
                      }
                    : { backgroundColor: fill(index) }
                }
              />
            ))}
          </div>
        </div>

        {/* Ticks */}
        <div aria-hidden className="relative h-3">
          {ticks.map((i) => (
            <span
              key={i}
              className={cn(
                "absolute top-0 w-px",
                i % 10 === 0 ? "h-3 bg-foreground" : i % 5 === 0 ? "h-2 bg-border-strong" : "h-1 bg-border-strong",
              )}
              style={{ left: `${toPercent(RULER_MIN + i / 10)}%` }}
            />
          ))}
        </div>
        <div aria-hidden className="relative h-6">
          {Array.from({ length: RULER_MAX - RULER_MIN + 1 }, (_, i) => RULER_MIN + i).map((n) => (
            <span
              key={n}
              className={cn(
                "absolute top-1 font-display text-sm font-medium tabular-nums text-foreground",
                n === RULER_MIN ? "translate-x-0" : n === RULER_MAX ? "-translate-x-full" : "-translate-x-1/2",
              )}
              style={{ left: `${toPercent(n)}%` }}
            >
              {n}
            </span>
          ))}
        </div>
      </div>

      {/* What each band means, under its own segment */}
      <ol className="mt-8 grid grid-cols-1 gap-x-1 gap-y-6 sm:grid-cols-5">
        {bands.map((band, index) => (
          <li key={band.label} className="flex gap-3 sm:block sm:pr-4">
            <span
              aria-hidden
              className="mt-1 size-3 shrink-0 rounded-sm sm:hidden"
              style={
                index === 0
                  ? { backgroundColor: "var(--border-strong)" }
                  : { backgroundColor: fill(index) }
              }
            />
            <div>
              <p className={cn("text-lg font-medium", index === 0 ? "text-muted-foreground" : "text-foreground")}>
                {band.label}
              </p>
              <p className="text-sm tabular-nums text-muted-foreground">{band.range}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{band.meaning}</p>
            </div>
          </li>
        ))}
      </ol>

      <figcaption className="mt-10 border-t border-border pt-6 text-base leading-relaxed">
        <span className="text-foreground">When two agencies tie, the higher Results score ranks first.</span>
        <span className="text-muted-foreground"> If that is also level, Build quality decides.</span>
      </figcaption>
    </figure>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function HowWeRankPage() {
  const totalPoints = pillars.length * POINTS_PER_PILLAR;

  return (
    <div className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: methodologyFaqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }),
        }}
      />
      {/* Hero ---------------------------------------------------------------- */}
      <section id="goal" className="scroll-mt-20 pb-20 pt-28 sm:pb-28 sm:pt-36">
        <Container size="wide">
          <nav aria-label="Breadcrumb" className="mb-14 sm:mb-20">
            <ol className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
              <li className="flex items-center gap-1">
                <Link href="/" className="transition-colors hover:text-foreground">
                  Home
                </Link>
                <ChevronRight aria-hidden className="size-3" />
              </li>
              <li>
                <span aria-current="page" className="text-foreground">How We Rank</span>
              </li>
            </ol>
          </nav>

          <h1 className="max-w-6xl text-balance text-5xl font-medium leading-[1.02] tracking-[-0.035em] text-foreground sm:text-6xl">
            How we rank web development agencies in the UAE
          </h1>

          <Lead
            className="mt-6 max-w-3xl"
            lead="Today, our editors set the order, using Clutch review count as a guide. No agency has an editorial score yet."
            rest="This page sets out the scoring method that will replace that order: four equal pillars, the same for every agency. Listing is free and no position can be bought."
          />
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button asChild size="lg">
              <Link href="/categories/services">
                See the rankings
                <ArrowRight />
              </Link>
            </Button>
            <p className="text-sm text-muted-foreground">
              Updated {formatDate(methodologyUpdated)} by the editorial team
            </p>
          </div>

          {/* Contents */}
          <nav aria-labelledby="toc-title" className="mt-16 rounded-3xl border border-border bg-surface p-6 sm:p-10">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
              <h2 id="toc-title" className="text-2xl font-medium tracking-[-0.02em] text-foreground sm:text-3xl">
                On this page
              </h2>
              <p className="text-sm text-muted-foreground">
                {toc.length} parts, in reading order. Jump to the one you need.
              </p>
            </div>
            <ol className="mt-8 grid grid-cols-1 gap-x-10 md:grid-cols-2">
              {toc.map((item, index) => (
                <li key={item.id} className="border-t border-border">
                  <a
                    href={`#${item.id}`}
                    className="group -mx-3 my-1 flex items-center gap-4 rounded-xl px-3 py-3.5 transition-colors hover:bg-background"
                  >
                    <span className="w-6 shrink-0 font-display text-sm font-semibold tabular-nums text-accent">
                      {pad(index + 1)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-base font-medium text-foreground transition-colors group-hover:text-accent">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">{item.hint}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </Container>
      </section>

      {/* Pillars ------------------------------------------------------------- */}
      <Chapter
        id="pillars"
        figure={String(pillars.length)}
        figureLabel="Pillars in every agency’s score, weighted equally"
        title="What we score every agency on"
        lead="Each pillar asks one question about an agency, and we answer it only from evidence we can check."
        rest="Each is scored out of 10 and carries equal weight, so the total is the average of the four."
        aside={<Rubric total={totalPoints} />}
      >
        {pillars.map((pillar) => (
          <Row key={pillar.key} name={pillar.name} meta={`${POINTS_PER_PILLAR} points`}>
            <p className="max-w-2xl text-xl font-medium leading-snug tracking-[-0.01em] text-foreground sm:text-2xl">
              {pillar.question}
            </p>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">{pillar.summary}</p>
            <div className="mt-8 grid grid-cols-1 overflow-hidden rounded-2xl border border-border md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
              <div className="bg-background p-6 sm:p-7">
                <PanelHeading
                  title="What we check"
                  hint="Each check is a yes or no, or a small tier."
                  count={`${pillar.checks.length} checks`}
                />
                <Checklist items={pillar.checks} tone="yes" />
              </div>
              <div className="flex flex-col gap-8 border-t border-border bg-surface p-6 sm:p-7 md:border-l md:border-t-0">
                <div>
                  <PanelHeading title="Evidence we use" hint="Where we look to confirm the checks." />
                  <Tags items={pillar.evidence} />
                </div>
              </div>
            </div>
          </Row>
        ))}
      </Chapter>

      {/* What doesn't count -------------------------------------------------- */}
      <Chapter
        id="excluded"
        figure={String(pillars.reduce((sum, pillar) => sum + pillar.excluded.length, 0))}
        figureLabel="Kinds of evidence we ignore, across all four pillars"
        title="What doesn’t count toward a score"
        lead="Some evidence looks convincing but cannot be checked, or says nothing about work that went live."
        rest="We ignore it on every pillar, however good it looks."
      >
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-border bg-surface sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, index) => (
            <div
              key={pillar.key}
              className={cn(
                "border-border p-6 sm:p-7",
                index > 0 && "border-t sm:border-t-0",
                index % 2 === 1 && "sm:border-l",
                index >= 2 && "sm:border-t lg:border-t-0",
                index > 0 && "lg:border-l",
              )}
            >
              <h3 className="mb-4 text-sm font-semibold text-foreground">{pillar.name}</h3>
              <Checklist items={pillar.excluded} tone="no" />
            </div>
          ))}
        </div>
      </Chapter>

      {/* Process ------------------------------------------------------------- */}
      <Chapter
        id="verification"
        figure="90"
        figureLabel="Days between re-verifications of every scored agency"
        title="How we check an agency before scoring it"
        lead="Every agency passes four steps before we publish a score for it."
        rest="The agencies listed now have been checked against their Clutch profile and, where we could open it, their own website. They have not been through all four steps."
      >
        <ol className="grid grid-cols-1 gap-x-8 gap-y-10 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, index) => (
            <li key={step.title}>
              <p className="font-display text-sm font-medium tabular-nums text-accent">Step {index + 1}</p>
              <h3 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-foreground">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>
      </Chapter>

      {/* Specialisms --------------------------------------------------------- */}
      <Chapter
        id="specialisms"
        figure={String(specialisms.length)}
        figureLabel="Services, each with its own evidence focus"
        title="What we look for in each service"
        lead="The four pillars and their weights never change."
        rest="What changes is the evidence that matters most inside them, because a Shopify store and a custom web app are proven in different ways."
      >
        {specialisms.map((item) => (
          <Row key={item.name} name={item.name}>
            <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">{item.focus}</p>
          </Row>
        ))}
      </Chapter>

      {/* Scores -------------------------------------------------------------- */}
      <Chapter
        id="scores"
        figure="8.4"
        figureLabel="An example total: 84 of 100 points"
        title="What each score means"
        lead="Each pillar is shown out of 10, rounded to one decimal."
        rest="The total is the average of the four, so a total of 8.4 is 84 of 100 points."
      >
        <ScoreRuler example={8.4} />
      </Chapter>

      {/* Independence -------------------------------------------------------- */}
      <Chapter
        id="independence"
        figure="0"
        figureLabel="Paid placements, sponsored slots or badges"
        title="Why rankings can’t be bought"
        lead="Three rules keep every ranking independent."
        rest="If something on a listing is wrong, send us the evidence and we’ll correct it within 48 hours of verifying it."
        aside={
          <div className="flex flex-wrap gap-3">
            <Button asChild size="md">
              <Link href="/contact">Request a correction</Link>
            </Button>
            <Button asChild size="md" variant="outline">
              <Link href="/list-your-agency">Get your agency listed</Link>
            </Button>
          </div>
        }
      >
        {commitments.map((item) => (
          <Row key={item.title} name={item.title}>
            <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">{item.description}</p>
          </Row>
        ))}
      </Chapter>

      <FAQ
        className="border-t border-border bg-background"
        items={methodologyFaqs}
        title="Questions about the method"
        banner={{
          title: "Have a question about a score?",
          description: "Ask us about any ranking or score. An editor will reply in writing.",
        }}
      />
    </div>
  );
}
