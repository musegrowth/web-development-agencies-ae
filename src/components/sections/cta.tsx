import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";

import { categories } from "@/lib/data/categories";
import { pillars } from "@/lib/data/methodology";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

type CTAProps = {
  title?: string;
  description?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
};

export function CTA({
  title = "Ready to find your web development agency?",
  description = "Compare UAE web development agencies on their scores, rates and past clients, then contact the ones that fit.",
  primary = { label: "Browse top agencies", href: "/categories/web-development" },
  secondary = { label: "Our Methodology", href: "/how-we-rank" },
}: CTAProps) {
  return (
    <section className="px-4 pb-20 pt-6 sm:px-6 sm:pb-24 lg:px-8">
      <Container size="wide" className="px-0 sm:px-0 lg:px-0">
        <Reveal variant="scale">
          <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-ink px-6 py-16 text-center sm:rounded-[2.5rem] sm:px-12 sm:py-20">
            {/* Gradient wash */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(80%_120%_at_50%_120%,color-mix(in_oklab,var(--accent)_55%,transparent),transparent_60%)] opacity-70"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -left-24 -top-24 -z-10 size-80 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--success)_35%,transparent),transparent_65%)] blur-2xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12]"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />


            <h2 className="mx-auto max-w-3xl text-balance text-3xl font-bold leading-[1.1] tracking-display text-white sm:text-4xl">
              {title}
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-white/80 sm:text-base">
              {description}
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="xl" className="w-full bg-white text-ink hover:brightness-95 sm:w-auto">
                <Link href={primary.href}>
                  {primary.label}
                  <ArrowRight />
                </Link>
              </Button>
              <Button
                asChild
                size="xl"
                variant="outline"
                className="w-full border-white/25 bg-white/5 text-white hover:border-white/40 hover:bg-white/10 sm:w-auto"
              >
                <Link href={secondary.href}>{secondary.label}</Link>
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/70">
              <span className="inline-flex items-center gap-1.5">
                <BadgeCheck className="size-3.5" />
                {categories.length} web development services
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BadgeCheck className="size-3.5" />
                {pillars.length} published ranking pillars
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BadgeCheck className="size-3.5" />
                Free for buyers
              </span>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
