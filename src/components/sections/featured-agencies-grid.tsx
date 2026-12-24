"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Layers,
  MapPin,
  Star,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { BADGES } from "@/lib/listicle/normalize";
import type { ListicleAgency } from "@/lib/listicle/types";
import { AgencyLogo } from "@/components/listicle/agency-card";

/** Cards per page: two rows of three on desktop. */
const PAGE_SIZE = 6;

/* -------------------------------------------------------------------------- */
/*  Card                                                                      */
/* -------------------------------------------------------------------------- */

function Stars({ rating }: { rating: number }) {
  const full = Math.round(rating);
  return (
    <span aria-hidden className="flex items-center gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={cn("size-3.5", i < full ? "fill-accent text-accent" : "fill-muted text-border-strong")}
        />
      ))}
    </span>
  );
}

function Detail({
  icon: Icon,
  className,
  children,
}: {
  icon: LucideIcon;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <li className={cn("flex items-start gap-3", className)}>
      <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-background text-muted-foreground shadow-soft">
        <Icon aria-hidden className="size-3.5" />
      </span>
      <span className="pt-1 text-sm leading-snug text-muted-foreground">{children}</span>
    </li>
  );
}

function FeaturedAgencyCard({ agency }: { agency: ListicleAgency }) {
  const cta = agency.profileExternal ? "Visit website" : "View profile";
  const Arrow = agency.profileExternal ? ArrowUpRight : ArrowRight;
  const place = [agency.location.city, agency.location.country].filter(Boolean).join(", ");
  const price = agency.minProject
    ? { label: "Projects from", value: agency.minProject.replace(/\+$/, "") }
    : agency.hourlyRate
      ? { label: "Rates", value: agency.hourlyRate }
      : undefined;
  // Badges when the agency has earned any, otherwise its two main services.
  const chips = agency.badges.length
    ? agency.badges.slice(0, 2).map((badge) => BADGES[badge].label)
    : agency.services.slice(0, 2);

  const linkClass =
    "after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring";

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-elevated shadow-soft transition-[border-color,box-shadow] duration-150 hover:border-accent/50 hover:shadow-card">
      <span className="absolute left-4 top-4 rounded-full bg-surface-2 px-2 py-0.5 font-display text-xs font-semibold tabular-nums text-muted-foreground">
        #{agency.rank}
      </span>
      {agency.scores.total !== undefined ? (
        <span className="absolute right-4 top-4 rounded-lg bg-accent px-2 py-1 font-display text-sm font-bold leading-none tabular-nums text-accent-foreground">
          <span className="sr-only">Our score: </span>
          {agency.scores.total.toFixed(1)}
          <span className="text-xs font-medium">/10</span>
        </span>
      ) : null}

      {/* Identity */}
      <div className="flex flex-col items-center px-6 pb-5 pt-8 text-center">
        <AgencyLogo agency={agency} className="size-16 rounded-xl" />

        <h3 className="mt-4 text-xl font-semibold leading-snug text-foreground transition-colors group-hover:text-accent">
          {agency.profileHref ? (
            agency.profileExternal ? (
              <a href={agency.profileHref} target="_blank" rel="noopener noreferrer nofollow" className={linkClass}>
                {agency.name}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <Link href={agency.profileHref} className={linkClass}>
                {agency.name}
              </Link>
            )
          ) : (
            agency.name
          )}
        </h3>

        {agency.rating !== undefined ? (
          <p className="mt-1.5 flex min-h-6 flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <span className="font-display text-base font-semibold tabular-nums text-foreground">
              {agency.rating.toFixed(1)}
            </span>
            <Stars rating={agency.rating} />
            {agency.reviews ? (
              <span className="text-sm text-muted-foreground">
                ({agency.reviews} reviews{agency.ratingSource ? ` on ${agency.ratingSource}` : ""})
              </span>
            ) : null}
          </p>
        ) : (
          <p className="mt-1.5 flex min-h-6 items-center text-sm text-muted-foreground">Not yet rated</p>
        )}

        {agency.tagline ? (
          <p className="mt-3 line-clamp-2 text-sm font-medium leading-relaxed text-foreground">{agency.tagline}</p>
        ) : null}

        {chips.length ? (
          <ul className="mt-4 flex flex-wrap justify-center gap-2 max-sm:hidden">
            {chips.map((chip) => (
              <li
                key={chip}
                className="rounded-lg border border-border px-2.5 py-1 text-xs font-medium text-foreground"
              >
                {chip}
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {/* Facts and action, on a grey ground */}
      <div className="flex flex-1 flex-col border-t border-border bg-surface">
      <ul className="flex flex-1 flex-col gap-2 px-6 py-4 sm:gap-3 sm:py-5">
        {agency.services.length ? (
          <Detail icon={Layers} className="max-sm:hidden">
            <span className="font-medium text-foreground">{agency.services.length} services</span>
            {agency.services[0] ? <>, led by {agency.services[0]}</> : null}
          </Detail>
        ) : null}
        {place ? (
          <Detail icon={MapPin}>
            Based in <span className="font-medium text-foreground">{place}</span>
          </Detail>
        ) : null}
        {price ? (
          <Detail icon={Wallet}>
            {price.label} <span className="font-medium text-foreground">{price.value}</span>
          </Detail>
        ) : null}
        {agency.teamSize ? (
          <Detail icon={Users}>
            <span className="font-medium text-foreground">{agency.teamSize}</span> people
          </Detail>
        ) : null}
      </ul>

      {agency.profileHref ? (
        <div className="px-6 pb-6">
          <span
            aria-hidden
            className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-accent-soft py-3 font-display text-sm font-semibold text-accent-soft-foreground transition-colors group-hover:bg-accent group-hover:text-accent-foreground"
          >
            {cta}
            <Arrow className="size-4" />
          </span>
        </div>
      ) : null}
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/*  Pagination                                                                */
/* -------------------------------------------------------------------------- */

const pageButton =
  "grid size-10 place-items-center rounded-full font-display text-sm font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function Pagination({
  page,
  pages,
  onChange,
}: {
  page: number;
  pages: number;
  onChange: (page: number) => void;
}) {
  const atEnd = page === pages - 1;
  const idle = "bg-muted text-muted-foreground hover:bg-surface-2 hover:text-foreground";
  const disabled = "disabled:pointer-events-none disabled:opacity-40";

  return (
    <nav aria-label="Featured agencies pages" className="mt-10 flex items-center justify-center gap-2">
      {Array.from({ length: pages }, (_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onChange(i)}
          aria-label={`Page ${i + 1}`}
          aria-current={i === page ? "page" : undefined}
          className={cn(pageButton, i === page ? "bg-foreground text-background" : idle)}
        >
          {i + 1}
        </button>
      ))}
      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={atEnd}
        aria-label="Next page"
        className={cn(pageButton, idle, disabled)}
      >
        <ArrowRight aria-hidden className="size-4" />
      </button>
    </nav>
  );
}

/* -------------------------------------------------------------------------- */
/*  Grid                                                                      */
/* -------------------------------------------------------------------------- */

const arrowButton =
  "grid size-12 place-items-center rounded-full border transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-35";

/** Phones: one card at a time, moved by swipe or the arrows. Tablet and desktop: a grid. */
export function FeaturedAgenciesGrid({ agencies }: { agencies: ListicleAgency[] }) {
  const [page, setPage] = React.useState(0);
  const pages = Math.ceil(agencies.length / PAGE_SIZE);
  const visible = agencies.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  const track = React.useRef<HTMLUListElement>(null);
  const [slide, setSlide] = React.useState(0);

  /** Distance from one card to the next, gap included. */
  const step = () => {
    const cards = track.current?.children;
    if (!cards || cards.length < 2) return 0;
    return (cards[1] as HTMLElement).offsetLeft - (cards[0] as HTMLElement).offsetLeft;
  };

  const onScroll = () => {
    const width = step();
    if (track.current && width > 0) setSlide(Math.round(track.current.scrollLeft / width));
  };

  const goTo = (index: number) => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.current?.scrollTo({ left: index * step(), behavior: calm ? "auto" : "smooth" });
  };

  const changePage = (next: number) => {
    setPage(next);
    setSlide(0);
    track.current?.scrollTo({ left: 0 });
  };

  return (
    <>
      <ul
        ref={track}
        onScroll={onScroll}
        className="no-scrollbar relative -mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 sm:mx-0 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:p-0 lg:grid-cols-3"
      >
        {visible.map((agency) => (
          <li key={agency.slug} className="w-full shrink-0 snap-start sm:h-full sm:w-auto">
            <FeaturedAgencyCard agency={agency} />
          </li>
        ))}
      </ul>

      {visible.length > 1 ? (
        <div className="mt-4 flex items-center justify-center gap-3 sm:hidden">
          <button
            type="button"
            onClick={() => goTo(slide - 1)}
            disabled={slide === 0}
            aria-label="Previous agency"
            className={cn(arrowButton, "border-border-strong bg-elevated text-foreground")}
          >
            <ArrowLeft aria-hidden className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => goTo(slide + 1)}
            disabled={slide >= visible.length - 1}
            aria-label="Next agency"
            className={cn(arrowButton, "border-foreground bg-foreground text-background")}
          >
            <ArrowRight aria-hidden className="size-5" />
          </button>
          <p role="status" className="sr-only">
            Agency {slide + 1} of {visible.length}
          </p>
        </div>
      ) : null}

      {pages > 1 ? <Pagination page={page} pages={pages} onChange={changePage} /> : null}
    </>
  );
}
