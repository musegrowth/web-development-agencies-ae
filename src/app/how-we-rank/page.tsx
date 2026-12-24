import * as React from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/data/site";
import { pageMetadata } from "@/lib/metadata";
import {
  checkedAgencies,
  EXAMPLE_SLUG,
  methodologyUpdated,
  pillars,
  type Pillar,
} from "@/lib/data/methodology";
import { PageHeader } from "@/components/layout/page-header";
import { Container } from "@/components/ui/container";

export const metadata = pageMetadata({
  title: "How We Score Web Development Agencies in UAE",
  description:
    "See the twenty checks behind every web development agency score in UAE, what earns full points, and one agency’s total worked out line by line.",
  path: "/how-we-rank",
});

const WORDS = ["none", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
const ORDINALS = ["", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth"];
const word = (n: number) => WORDS[n] ?? String(n);
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** Heading on the left, text on the right. */
function Part({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-border py-12 sm:py-16">
      <Container size="wide" className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        <h2 className="text-2xl font-bold leading-tight tracking-display text-foreground sm:text-3xl lg:col-span-4">
          {title}
        </h2>
        <div className="flex max-w-2xl flex-col gap-5 text-base leading-relaxed text-foreground sm:text-lg sm:leading-relaxed lg:col-span-8">
          {children}
        </div>
      </Container>
    </section>
  );
}

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="font-medium text-accent underline underline-offset-4 hover:no-underline">
      {children}
    </Link>
  );
}

/** One pillar of the worked example. Rows stack on phones and line up as a table from `lg`. */
function PillarRows({
  pillar,
  points,
  score,
  fullMarks,
}: {
  pillar: Pillar;
  points: number[];
  score: number;
  fullMarks: number[];
}) {
  return (
    <tbody role="rowgroup" className="block lg:table-row-group">
      <tr role="row" className="block bg-surface lg:table-row">
        <th
          role="columnheader"
          scope="colgroup"
          colSpan={5}
          className="block px-5 py-3 text-left text-base font-semibold text-foreground lg:table-cell"
        >
          {pillar.name}
          <span className="ml-2 font-normal tabular-nums text-muted-foreground">{score} out of 10</span>
        </th>
      </tr>
      {pillar.checks.map((check, index) => (
        <tr
          key={check.name}
          role="row"
          className="relative block border-t border-border px-5 py-4 lg:table-row lg:p-0 [&>td]:lg:border-t [&>th]:lg:border-t [&>td]:lg:border-border [&>th]:lg:border-border"
        >
          <th
            role="rowheader"
            scope="row"
            className="block pr-14 text-left align-top font-semibold text-foreground lg:table-cell lg:w-44 lg:px-5 lg:py-4"
          >
            {check.name}
          </th>
          <td role="cell" className="mt-1 block align-top text-muted-foreground lg:mt-0 lg:table-cell lg:px-5 lg:py-4">
            <span className="lg:hidden">Full points: </span>
            {check.full}
          </td>
          <td role="cell" className="mt-2 block align-top text-foreground lg:mt-0 lg:table-cell lg:px-5 lg:py-4">
            {check.example}
          </td>
          <td
            role="cell"
            className={cn(
              "absolute right-5 top-4 text-right align-top font-display text-lg font-bold tabular-nums leading-none lg:static lg:table-cell lg:w-20 lg:px-5 lg:py-4 lg:leading-normal",
              points[index] === 0 ? "text-cta" : "text-accent",
            )}
          >
            {points[index]}
          </td>
          <td
            role="cell"
            className="mt-2 block align-top text-sm tabular-nums text-muted-foreground lg:mt-0 lg:table-cell lg:w-36 lg:px-5 lg:py-4 lg:text-right"
          >
            {fullMarks[index]}
            <span className="lg:hidden">
              {fullMarks[index] === 1 ? " agency" : " agencies"} got full points
            </span>
          </td>
        </tr>
      ))}
    </tbody>
  );
}

export default function HowWeRankPage() {
  const checked = checkedAgencies();
  const count = checked.length;
  const example = checked.find((item) => item.agency.slug === EXAMPLE_SLUG) ?? checked[0]!;
  const { agency } = example;

  /** How many agencies got exactly `value` on a check, looked up by the check's name. */
  const tally = (name: string, value: number) => {
    for (const pillar of pillars) {
      const index = pillar.checks.findIndex((check) => check.name === name);
      if (index >= 0) return checked.filter((item) => item.points[pillar.key][index] === value).length;
    }
    throw new Error(`No check called ${name}`);
  };

  const rated = checked.filter((item) => item.agency.rating !== undefined);
  const ratings = rated.map((item) => item.agency.rating as number);
  const totals = checked.map((item) => item.agency.scores.total ?? 0);
  const parts = pillars.map((pillar) => agency.scores[pillar.score] ?? 0);
  const exact = parts.reduce((sum, part) => sum + part, 0) / parts.length;

  return (
    <div className="bg-background">
      <PageHeader
        title="How we score web development agencies"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "How We Rank" }]}
        className="border-b-0 pb-10 sm:pb-12"
      >
        <div className="flex max-w-3xl flex-col gap-5 text-lg leading-relaxed text-foreground">
          <p>
            For every agency we open two things, its own website and its Clutch profile, and look for the same
            twenty items. Each is worth up to 2 points. They fall into four groups of five, so each group is
            scored out of 10, and an agency’s total is the average of the four.
          </p>
          <p>
            Ranking by Clutch rating alone would have been quicker, but it wouldn’t tell you much. The{" "}
            {word(rated.length)} agencies here that have reviews are all rated between{" "}
            {Math.min(...ratings).toFixed(1)} and {Math.max(...ratings).toFixed(1)}.
          </p>
          <p className="text-sm text-muted-foreground">Scores last changed on {formatDate(methodologyUpdated)}.</p>
        </div>
      </PageHeader>

      {/* Worked example ------------------------------------------------------ */}
      <section id="example" className="scroll-mt-24 border-t border-border py-12 sm:py-16">
        <Container size="wide">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold leading-tight tracking-display text-foreground sm:text-4xl">
              {agency.name}’s {agency.scores.total?.toFixed(1)}, line by line
            </h2>
            <p className="mt-5 text-base leading-relaxed text-foreground sm:text-lg sm:leading-relaxed">
              <TextLink href={agency.profileHref}>{agency.name}</TextLink> has built websites in Dubai since{" "}
              {agency.founded} and comes {ORDINALS[agency.rank] ?? `number ${agency.rank}`} of {word(count)}. We
              picked it because it does well on most checks and still loses points on several, which shows how the
              scoring works. The last column counts how many of the {word(count)} agencies got full points on the
              same check.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-elevated">
            <table role="table" className="block w-full border-collapse text-sm leading-relaxed lg:table">
              <caption className="sr-only">
                The twenty checks, with the points {agency.name} got for each
              </caption>
              <thead role="rowgroup" className="hidden lg:table-header-group">
                <tr role="row" className="text-left text-muted-foreground">
                  <th role="columnheader" scope="col" className="px-5 py-3.5 font-medium">Check</th>
                  <th role="columnheader" scope="col" className="px-5 py-3.5 font-medium">What earns 2 points</th>
                  <th role="columnheader" scope="col" className="px-5 py-3.5 font-medium">What we found</th>
                  <th role="columnheader" scope="col" className="px-5 py-3.5 text-right font-medium">Points</th>
                  <th role="columnheader" scope="col" className="px-5 py-3.5 text-right font-medium">Got full points</th>
                </tr>
              </thead>
              {pillars.map((pillar) => (
                <PillarRows
                  key={pillar.key}
                  pillar={pillar}
                  points={example.points[pillar.key]}
                  score={agency.scores[pillar.score] ?? 0}
                  fullMarks={pillar.checks.map((check) => tally(check.name, 2))}
                />
              ))}
            </table>
          </div>

          <p className="mt-8 max-w-3xl text-base leading-relaxed text-foreground sm:text-lg sm:leading-relaxed">
            {parts.slice(0, -1).join(", ")} and {parts[parts.length - 1]} average out at {exact}, which we show as{" "}
            {agency.scores.total?.toFixed(1)}. Totals currently run from {Math.min(...totals).toFixed(1)} to{" "}
            {Math.max(...totals).toFixed(1)}. If two agencies finish level, the one with the better results score
            goes first, and design taste settles it after that.
          </p>
        </Container>
      </section>

      <Part title="What this round of checks turned up">
        <p>
          Handover is where most agencies fall short. {capital(word(tally("Handover", 2)))} of the{" "}
          {word(count)} explain properly what you are left with at the end, meaning who owns the code and whether
          anyone trains your team. {capital(word(tally("Handover", 0)))} don’t mention it on any page we read. Ask
          about it before you sign, whichever agency you choose.
        </p>
        <p>
          Almost all of them name clients and show projects, so those checks hardly affect the order. Only{" "}
          {word(tally("Measured result", 2))} put a number on what a project did for a client. Shakuro says its
          work for Proko, an art education site, cut content moderation time by 70%. Projecx reports a 70% drop in
          fake property listings for Abu Dhabi’s real estate regulator.
        </p>
        <p>
          {capital(word(tally("Named leaders", 0)))} agencies don’t say who runs the company, at least not on the
          pages we read. You would have to ask on the first call.
        </p>
      </Part>

      <Part title="Where the scores can be wrong">
        <p>
          Layout, consistency, the phone version and originality are opinions. We form them from the homepage on a
          desktop and a phone, and you might mark any of them half a point higher or lower. The other sixteen checks
          rest on a number, or on something that either is or isn’t on the site.
        </p>
        <p>
          A zero means we didn’t find something on the pages we opened, usually the homepage, the about page, a
          service page and the portfolio. It could be somewhere else. We first published {agency.name} at 7.4,
          then raised it on 24 December 2026 after a second read found client results we had missed.
        </p>
        <p>
          Newer names on Clutch lose out as well. Two checks depend on reviews, so an agency without any can’t get
          more than 6 for results. All four agencies based in Abu Dhabi are in that position.
        </p>
        <p>
          We haven’t phoned clients or read anyone’s code, and price isn’t part of the score. Use the ranking to
          decide who to call, then ask for two references.
        </p>
      </Part>

      <Part id="verification" title="Getting listed or corrected">
        <p>
          An agency can be listed if its Clutch profile shows a base in UAE and web development among its services.
          We found the current {word(count)} there. If yours is missing, <TextLink href="/list-your-agency">apply here</TextLink>.
          It’s free.
        </p>
        <p>
          City pages follow the same idea and list agencies based in that city. Musemind has its
          headquarters in Dubai and appears under Abu Dhabi too, because Clutch lists an office there.
        </p>
        <p>
          Everyone is checked again every 90 days. If something is wrong before then,{" "}
          <TextLink href="/contact">send us a link</TextLink> that shows the right information and we’ll change it
          within 48 hours of confirming it. Agencies can ask for their own points, check by check.
        </p>
      </Part>

      <Part title="Money and connections">
        <p>
          Nobody can pay for a position, a badge or a better score, and we don’t run sponsored listings. If an
          agency is connected to the people behind this directory, its profile has to say so, and it goes through
          the same twenty checks.
        </p>
        <p>
          The results are in the <TextLink href="/categories/web-development">UAE ranking</TextLink>, with separate
          lists for <TextLink href="/categories/web-development/dubai">Dubai</TextLink> and{" "}
          <TextLink href="/categories/web-development/abu-dhabi">Abu Dhabi</TextLink>.
        </p>
      </Part>
    </div>
  );
}
