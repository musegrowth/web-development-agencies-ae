import { Check } from "lucide-react";

import { steps } from "@/lib/data/marketing";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/ui/reveal";

export function Steps() {
  return (
    <Section id="how-it-works" className="bg-surface">
      <Container size="wide">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            title="How to shortlist an agency here"
            description="Pick a service, compare the scores, then contact the agencies yourself. Nobody pays to appear on a list."
          />
        </div>

        <Stagger
          stagger={0.12}
          className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-8"
        >
          {steps.map((step) => (
            <StaggerItem key={step.number} className="relative h-full">
              <article className="flex h-full flex-col rounded-2xl border border-border bg-elevated p-6 transition-[border-color,box-shadow] duration-150 hover:border-accent/40 hover:shadow-card sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display text-4xl font-bold leading-none tracking-display tabular-nums text-accent sm:text-6xl">
                    {step.number}
                  </span>
                  <span className="grid size-12 place-items-center rounded-xl bg-accent-soft text-accent-soft-foreground">
                    <step.icon aria-hidden className="size-6" />
                  </span>
                </div>

                <h3 className="mt-8 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>

                {/* mt-auto pins the checklist to the card bottom so rows align */}
                <div className="mt-auto pt-6">
                  <ul className="flex flex-col gap-3 border-t border-border pt-6">
                    {step.detail.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-center gap-2.5 text-sm font-medium text-foreground"
                      >
                        <span className="grid size-5 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                          <Check aria-hidden className="size-3" />
                        </span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>

            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
