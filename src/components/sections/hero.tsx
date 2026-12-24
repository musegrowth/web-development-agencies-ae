"use client";

import { motion } from "framer-motion";

import { Container } from "@/components/ui/container";
import { rankingYear } from "@/lib/data/site";

const EASE = [0.22, 1, 0.36, 1] as const;

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE } },
};

export function Hero() {
  return (
    <section className="relative isolate z-10 overflow-hidden bg-ink pb-16 pt-32 text-white sm:pb-20 sm:pt-40 lg:pb-24 lg:pt-48">
      <div
        aria-hidden
        className="pattern-float pointer-events-none absolute right-0 top-0 -z-10 h-full w-[60rem] max-w-full bg-ink-accent/20 [mask-image:url(/patterns/khatam-stars.svg)] [mask-position:right_top] [mask-repeat:no-repeat] [mask-size:cover]"
      />
      <Container size="wide">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center"
        >
          <motion.h1
            variants={item}
            className="max-w-5xl text-4xl font-bold leading-[1.12] tracking-display sm:text-6xl lg:text-7xl"
          >
            {/* Two fixed lines from `sm` up; on phones each group wraps as a unit. */}
            <span className="block">
              Find the Top{" "}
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
                  <motion.path
                    d="M2 8.5C60 3.5 140 2 298 6"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4, ease: EASE }}
                  />
                </svg>
              </span>
            </span>{" "}
            <span className="block">
              Agencies in <span className="whitespace-nowrap">UAE {rankingYear}</span>
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-2xl text-pretty text-base leading-relaxed text-white/90 sm:text-lg"
          >
            Every agency here is scored on the same four pillars: design taste,
            process, results and team depth. Use the scores to shortlist the
            Dubai and Abu Dhabi teams that fit your project.
          </motion.p>
        </motion.div>
      </Container>
    </section>
  );
}
