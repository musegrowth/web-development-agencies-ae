import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  CalendarDays,
  MapPin,
  ShieldCheck,
  Star,
  Users,
  Wallet,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { BADGES } from "@/lib/listicle/normalize";
import type { BadgeKey, ListicleAgency } from "@/lib/listicle/types";
import { PlatformLinks } from "./platform-icons";

const BADGE_TONE: Record<
  (typeof BADGES)[BadgeKey]["tone"],
  { className: string; icon: typeof BadgeCheck }
> = {
  verified: {
    className: "border-success/30 bg-success-soft text-success",
    icon: BadgeCheck,
  },
  platform: {
    className: "border-brand/30 bg-brand-soft text-brand",
    icon: ShieldCheck,
  },
  rated: {
    className: "border-accent/30 bg-accent-soft text-accent-soft-foreground",
    icon: Star,
  },
  partner: {
    className: "border-border-strong bg-surface text-muted-foreground",
    icon: Award,
  },
};

function AgencyBadge({ badge }: { badge: BadgeKey }) {
  const meta = BADGES[badge];
  const tone = BADGE_TONE[meta.tone];
  const Icon = tone.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-xs font-medium leading-tight",
        tone.className,
      )}
    >
      <Icon className="size-3" />
      {meta.label}
    </span>
  );
}

/** The agency's own mark when on file, otherwise a gradient initials tile. */
export function AgencyLogo({
  agency,
  className,
}: {
  agency: ListicleAgency;
  /** Size override, e.g. "size-11". Defaults to 56px. */
  className?: string;
}) {
  if (agency.logoUrl) {
    return (
      <span
        className={cn(
          "block size-14 overflow-hidden rounded-md border border-border bg-surface shadow-soft",
          className,
        )}
      >
        <Image
          src={agency.logoUrl}
          alt={`${agency.name} logo`}
          width={56}
          height={56}
          className="size-full object-cover"
        />
      </span>
    );
  }

  return (
    <span
      aria-hidden
      className={cn(
        "grid size-14 place-items-center rounded-md bg-gradient-to-br font-display text-lg font-bold text-white shadow-soft",
        agency.gradient,
        className,
      )}
    >
      {agency.initials}
    </span>
  );
}

/** Service tags shown on a phone. The rest are on the profile. */
const PHONE_SERVICES = 2;

const STRETCHED_LINK =
  "after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring sm:after:rounded-3xl";

export function ListicleAgencyCard({
  agency,
  showRank = true,
  className,
}: {
  agency: ListicleAgency;
  showRank?: boolean;
  className?: string;
}) {
  const hasProfile = agency.profileHref.length > 0;

  const headline = hasProfile ? (
    agency.profileExternal ? (
      <a
        href={agency.profileHref}
        target="_blank"
        rel="noopener noreferrer nofollow"
        className={STRETCHED_LINK}
      >
        {agency.name}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    ) : (
      <Link href={agency.profileHref} className={STRETCHED_LINK}>
        {agency.name}
      </Link>
    )
  ) : (
    agency.name
  );

  const cities = [agency.location.city, ...agency.officeCities].filter(Boolean);
  const place = cities.length ? cities.join(" and ") : agency.location.label;
  const facts = [
    place ? { icon: MapPin, text: place } : null,
    agency.hourlyRate ? { icon: Wallet, text: agency.hourlyRate } : null,
    agency.teamSize ? { icon: Users, text: `${agency.teamSize} people` } : null,
    agency.founded ? { icon: CalendarDays, text: `Est. ${agency.founded}`, wideOnly: true } : null,
  ].filter((fact): fact is { icon: typeof MapPin; text: string; wideOnly?: boolean } => fact !== null);

  const { total } = agency.scores;
  const pillarScores = [
    { label: "Design", value: agency.scores.design },
    { label: "Process", value: agency.scores.process },
    { label: "Results", value: agency.scores.results },
    { label: "Team", value: agency.scores.team },
  ].filter((score): score is { label: string; value: number } => score.value !== undefined);

  const rating =
    typeof agency.rating === "number" ? (
      <>
        <Star aria-hidden className="size-4 fill-accent text-accent" />
        <span>
          <span className="font-semibold tabular-nums text-foreground">{agency.rating.toFixed(1)}</span>
          <span className="sr-only"> out of 5</span>
          {agency.reviews ? ` (${agency.reviews})` : null}
          {agency.ratingSource ? ` on ${agency.ratingSource}` : null}
        </span>
      </>
    ) : (
      <>
        <Star aria-hidden className="size-4" />
        No Clutch rating
      </>
    );

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-2xl border border-border bg-elevated p-4 transition-[border-color,box-shadow] duration-150 focus-within:border-accent/50 hover:border-accent/50 hover:shadow-card sm:rounded-3xl sm:p-6",
        className,
      )}
    >
      {/* Header: mark, name, rating */}
      <div className="flex items-start gap-3 sm:gap-4">
        <div className="relative shrink-0">
          <AgencyLogo agency={agency} className="size-12 sm:size-14" />
          {showRank ? (
            <span className="absolute -left-2 -top-2 grid size-7 place-items-center rounded-full bg-foreground font-display text-xs font-bold tabular-nums text-background ring-4 ring-elevated">
              <span className="sr-only">Rank </span>
              {agency.rank}
            </span>
          ) : null}
        </div>

        <div className="min-w-0 flex-1 pt-0.5">
          <h3 className="text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-accent">
            {headline}
          </h3>
          {agency.tagline ? (
            <p className="mt-0.5 text-sm text-muted-foreground">
              {agency.tagline}
            </p>
          ) : null}
        </div>

        {total !== undefined ? (
          <p className="shrink-0 rounded-lg bg-accent px-2.5 py-1.5 font-display leading-none text-accent-foreground">
            <span className="sr-only">Our score: </span>
            <span className="text-lg font-bold tabular-nums">{total.toFixed(1)}</span>
            <span className="text-xs font-medium">/10</span>
          </p>
        ) : null}
      </div>

      {pillarScores.length ? (
        <dl className="mt-4 grid grid-cols-4 rounded-lg bg-surface py-2 text-center">
          {pillarScores.map(({ label, value }) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="font-display text-sm font-semibold tabular-nums text-foreground">
                {value.toFixed(1)}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}

      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-muted-foreground sm:mt-4">
        <li className="flex items-center gap-1.5">{rating}</li>
        {facts.map(({ icon: Icon, text, wideOnly }) => (
          <li key={text} className={cn("flex items-center gap-1.5", wideOnly && "max-sm:hidden")}>
            <Icon aria-hidden className="size-4" />
            {text}
          </li>
        ))}
      </ul>

      {agency.badges.length ? (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {agency.badges.map((badge) => (
            <AgencyBadge key={badge} badge={badge} />
          ))}
        </div>
      ) : null}

      {agency.description ? (
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground sm:mt-4 sm:line-clamp-none">
          {agency.description}
        </p>
      ) : null}

      {agency.services.length ? (
        <ul className="mt-3 flex flex-wrap gap-1.5 sm:mt-4" aria-label="Services">
          {agency.services.map((service, index) => (
            <li
              key={service}
              className={cn(
                "rounded-full border border-border bg-surface px-2.5 py-1 text-xs font-medium leading-none text-foreground/80",
                index >= PHONE_SERVICES && "max-sm:hidden",
              )}
            >
              {service}
            </li>
          ))}
        </ul>
      ) : null}

      {/* Footer: always last, so it lines up across a row */}
      <div className="mt-auto flex items-center justify-between gap-3 pt-3 sm:pt-5">
        <div className="flex w-full items-center justify-between gap-3 border-t border-border pt-3 sm:pt-4">
          <PlatformLinks links={agency.links} agencyName={agency.name} />
          {hasProfile ? (
            <span
              aria-hidden
              className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-sm border border-border-strong px-4 font-display text-sm font-semibold text-foreground transition-colors duration-150 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground"
            >
              {agency.profileExternal ? "Visit website" : "View profile"}
              {agency.profileExternal ? (
                <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              ) : (
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              )}
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
