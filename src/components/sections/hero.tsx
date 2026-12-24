import { Container } from "@/components/ui/container";
import { TopList } from "@/components/sections/top-list";
import { rankingYear } from "@/lib/data/site";

/** No entrance animation on the text: it has to be readable at first paint. */
export function Hero() {
  return (
    <section className="relative isolate z-10 overflow-hidden bg-ink pb-8 pt-24 text-white sm:pb-12 sm:pt-36 lg:pt-40">
      <div
        aria-hidden
        className="pattern-float pointer-events-none absolute right-0 top-0 -z-10 h-full w-[60rem] max-w-full bg-ink-accent/20 [mask-image:url(/patterns/khatam-stars.svg)] [mask-position:right_top] [mask-repeat:no-repeat] [mask-size:cover]"
      />
      <Container size="wide">
        <div
          className="flex flex-col items-center text-center"
        >
          <h1
            className="max-w-5xl text-[clamp(1.75rem,8.4vw,2.25rem)] font-bold leading-[1.12] tracking-display sm:text-6xl lg:text-7xl"
          >
            {/* Two lines from `md` up and three on phones, at every width and in the fallback font. */}
            <span className="block">
              <span className="whitespace-nowrap">Find the Top</span>{" "}
              <span className="relative inline-block whitespace-nowrap">
                <span className="font-serif font-normal italic tracking-normal">
                  Web Development
                </span>
                <svg
                  aria-hidden
                  viewBox="0 0 300 12"
                  fill="none"
                  className="absolute -bottom-1 left-0 h-2.5 w-full text-cta"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 8.5C60 3.5 140 2 298 6"
                    pathLength={1}
                    className="draw-line"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>{" "}
            <span className="block whitespace-nowrap">
              Agencies in UAE {rankingYear}
            </span>
          </h1>

          <p
            className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-white/90 sm:mt-6 sm:text-lg"
          >
            Every agency is scored on design taste, process, results and team
            depth. Nobody can pay for a place.
          </p>
        </div>

        <TopList />
      </Container>
    </section>
  );
}
