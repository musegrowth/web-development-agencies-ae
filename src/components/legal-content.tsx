import * as React from "react";

import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export type LegalSection = {
  heading: string;
  body: string[];
  list?: string[];
};

export function LegalContent({
  sections,
  updated,
}: {
  sections: LegalSection[];
  updated: string;
}) {
  return (
    <Section className="bg-background">
      <Container size="narrow">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)]">
          <div>
            <Reveal className="rounded-2xl border border-border bg-surface px-5 py-4 text-sm text-muted-foreground sm:rounded-3xl">
              Last updated {updated}. This document is written to be read by
              buyers, agencies, and legal teams: plain language, no
              defined-term maze.
            </Reveal>

            <nav aria-label="On this page" className="mt-8">
              <p className="text-overline text-muted-foreground">
                On this page
              </p>
              <ol className="mt-3 flex flex-col gap-1.5">
                {sections.map((section, index) => (
                  <li key={section.heading}>
                    <a
                      href={`#section-${index + 1}`}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {index + 1}. {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="mt-12 flex flex-col gap-10">
              {sections.map((section, index) => (
                <Reveal key={section.heading} id={`section-${index + 1}`}>
                  <h2 className="text-lg font-semibold text-foreground">
                    {index + 1}. {section.heading}
                  </h2>
                  {section.body.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 40)}
                      className="mt-3 max-w-[60ch] text-base leading-relaxed text-muted-foreground"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.list?.length ? (
                    <ul className="mt-4 flex flex-col gap-2">
                      {section.list.map((item) => (
                        <li
                          key={item}
                          className="flex max-w-[60ch] gap-2.5 text-base leading-relaxed text-muted-foreground"
                        >
                          <span
                            className="mt-2.5 size-1 shrink-0 rounded-full bg-accent"
                            aria-hidden
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
