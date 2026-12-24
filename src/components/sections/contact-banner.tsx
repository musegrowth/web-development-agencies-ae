import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export type ContactBannerCopy = { title: string; description: string };

/** Default copy is for people choosing an agency; other audiences pass their own. */
export function ContactBanner({
  title = "Not sure which agency to choose?",
  description = "Start with agencies that have built sites like yours, then compare their rates and reviews. Questions about a listing or our method? Ask us.",
}: Partial<ContactBannerCopy>) {
  return (
    <Reveal
      delay={0.1}
      className="relative isolate mt-12 flex flex-col items-start gap-8 overflow-hidden rounded-2xl bg-ink p-7 sm:p-12 md:flex-row md:items-center md:justify-between md:gap-12"
    >
      {/* Decoration: the same star pattern as the hiring guide. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-6 -z-10 h-[24rem] w-[38rem] max-w-full bg-ink-accent/20 [mask-image:url(/patterns/khatam-stars.svg)] [mask-position:right_top] [mask-repeat:no-repeat] [mask-size:contain]"
      />
      <div>
        <h2 className="text-3xl font-bold leading-[1.1] tracking-display text-white sm:text-4xl">
          {title}
        </h2>
        <p className="mt-4 max-w-md text-base leading-relaxed text-white/90">
          {description}
        </p>
      </div>
      <Button asChild size="lg" className="shrink-0 focus-visible:outline-white">
        <Link href="/contact">Contact our team</Link>
      </Button>
    </Reveal>
  );
}
