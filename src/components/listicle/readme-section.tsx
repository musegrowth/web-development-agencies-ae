"use client";

import * as React from "react";
import { BookOpen, ChevronDown, Dot } from "lucide-react";

import { cn } from "@/lib/utils";
import type { RawReadme } from "@/lib/listicle/types";

export function ReadmeSection({
  readme,
  className,
}: {
  readme: RawReadme;
  className?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const contentId = React.useId();
  const sections = readme.sections ?? [];

  return (
    <section
      className={cn(
        "rounded-2xl border border-border bg-elevated p-5 sm:rounded-3xl sm:p-7",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <span className="text-overline inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-2.5 py-1 text-accent-soft-foreground">
            <BookOpen className="size-3" />
            README
          </span>
          <h2 className="mt-3 text-lg font-semibold text-foreground ">
            {readme.title ?? "About this category"}
          </h2>
        </div>
      </div>

      {readme.summary ? (
        <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-muted-foreground">
          {readme.summary}
        </p>
      ) : null}

      {sections.length ? (
        <>
          <div
            id={contentId}
            hidden={!open}
            className="mt-6 grid gap-6 border-t border-border pt-6 sm:grid-cols-2"
          >
            {sections.map((section) => (
              <article key={section.heading} className="min-w-0">
                <h3 className="text-lg font-semibold text-foreground">
                  {section.heading}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {section.body}
                </p>
                {section.bullets?.length ? (
                  <ul className="mt-3 flex flex-col gap-1.5">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex gap-1 text-sm leading-relaxed text-muted-foreground"
                      >
                        <Dot className="mt-0.5 size-4 shrink-0 text-accent" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls={contentId}
            className="mt-5 inline-flex items-center gap-1.5 rounded-sm border border-border-strong bg-background px-4 py-2 font-display text-sm font-semibold text-foreground transition-colors hover:border-accent/50 hover:text-accent"
          >
            {open ? "Show less" : "Read the full overview"}
            <ChevronDown
              className={cn(
                "size-4 transition-transform duration-300",
                open && "rotate-180",
              )}
            />
          </button>
        </>
      ) : null}
    </section>
  );
}
