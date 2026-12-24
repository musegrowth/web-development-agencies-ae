import { Check, Quote } from "lucide-react";

import { hiringGuide } from "@/lib/data/marketing";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";

const pad = (n: number) => String(n).padStart(2, "0");

/** Tints for the two sides of a comparison, so the two options read as distinct. */
const compareTones = [
  { box: "bg-accent-soft", tag: "bg-accent text-accent-foreground", icon: "text-accent" },
  { box: "bg-cta-soft", tag: "bg-cta text-cta-foreground", icon: "text-cta-soft-foreground" },
] as const;

export function HiringGuide() {
  return (
    <section
      id="hiring-guide"
      aria-labelledby="hiring-guide-heading"
      className="relative isolate overflow-clip bg-ink py-16 text-white sm:py-20 lg:py-24"
    >
      {/* Decoration: eight-point star corner and soft glow, matching the hero band. */}
      <div
        aria-hidden
        className="pattern-float pointer-events-none absolute -right-16 -top-10 -z-10 h-[30rem] w-[48rem] max-w-full bg-ink-accent/20 [mask-image:url(/patterns/khatam-stars.svg)] [mask-position:right_top] [mask-repeat:no-repeat] [mask-size:contain]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-40 -z-10 size-[36rem] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--cta)_28%,transparent),transparent_65%)] blur-2xl"
      />

      <Container size="wide">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Intro plus topic index; stays in view while the cards scroll on desktop. */}
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-28">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-overline font-semibold uppercase text-white ring-1 ring-white/20">
                <span className="size-1.5 rounded-full bg-cta" />
                Hiring guide
              </p>
              <h2
                id="hiring-guide-heading"
                className="mt-4 text-balance text-3xl font-bold leading-[1.1] tracking-display text-white sm:text-4xl"
              >
                What to settle before you hire a web development agency
              </h2>

              <nav aria-label="Hiring guide topics" className="mt-8 hidden lg:block">
                <ol className="flex flex-col gap-0.5">
                  {hiringGuide.map((topic, index) => (
                    <li key={topic.id}>
                      <a
                        href={`#guide-${topic.id}`}
                        className="group flex items-center gap-3 rounded-lg px-2.5 py-2 text-base font-medium text-white/80 transition-colors duration-150 hover:bg-white/10 hover:text-white"
                      >
                        <span className="grid size-7 shrink-0 place-items-center rounded-md bg-white/10 font-display text-xs font-bold tabular-nums text-white transition-colors duration-150 group-hover:bg-cta group-hover:text-cta-foreground">
                          {pad(index + 1)}
                        </span>
                        {topic.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </Reveal>
          </div>

          <Stagger stagger={0.08} className="flex flex-col gap-4 lg:col-span-7">
            {hiringGuide.map((topic, index) => (
              <StaggerItem key={topic.id}>
                <article
                  id={`guide-${topic.id}`}
                  aria-labelledby={`guide-${topic.id}-title`}
                  className="scroll-mt-28 rounded-2xl bg-elevated p-5 text-foreground shadow-lift sm:p-7"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      aria-hidden
                      className="font-display text-3xl font-bold leading-none tracking-display tabular-nums text-accent"
                    >
                      {pad(index + 1)}
                    </span>
                    <h3
                      id={`guide-${topic.id}-title`}
                      className="min-w-0 text-lg font-semibold leading-snug text-foreground"
                    >
                      <span className="sr-only">{`${index + 1}. `}</span>
                      {topic.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {topic.body}
                  </p>

                  {topic.compare ? (
                    <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
                      {topic.compare.map((side, sideIndex) => {
                        const tone = compareTones[sideIndex % 2 === 0 ? 0 : 1];
                        return (
                          <div key={side.label} className={cn("rounded-xl p-4 sm:p-5", tone.box)}>
                            <span
                              className={cn(
                                "inline-block rounded-md px-2 py-0.5 text-xs font-bold",
                                tone.tag,
                              )}
                            >
                              {side.label}
                            </span>
                            <p className="mt-2.5 text-sm font-semibold text-foreground">{side.summary}</p>
                            <ul className="mt-2.5 flex flex-col gap-2">
                              {side.items.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2.5 text-sm text-foreground"
                                >
                                  <Check
                                    aria-hidden
                                    className={cn("mt-0.5 size-4 shrink-0 stroke-[2.5]", tone.icon)}
                                  />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  ) : null}

                  <figure className="relative mt-5 overflow-hidden rounded-xl bg-ink px-5 py-4 text-white sm:px-6 sm:py-5">
                    <Quote
                      aria-hidden
                      className="absolute -right-1 -top-2 size-16 rotate-180 fill-white/5 text-white/5"
                    />
                    <figcaption className="flex items-center gap-2 text-overline font-semibold uppercase text-white/75">
                      <Quote aria-hidden className="size-3.5 fill-cta text-cta" />
                      Question to ask
                    </figcaption>
                    <blockquote className="relative mt-2 text-sm font-medium leading-relaxed text-white">
                      {topic.question}
                    </blockquote>
                  </figure>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}
