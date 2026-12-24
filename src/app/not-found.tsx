import Link from "next/link";
import { ArrowRight, Compass, Home, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

const suggestions = [
  { label: "Browse all services", href: "/categories", icon: Compass },
  { label: "Search agencies", href: "/agencies", icon: Search },
  { label: "Back to home", href: "/", icon: Home },
];

export default function NotFound() {
  return (
    <section className="relative overflow-hidden py-32 sm:py-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-pattern mask-fade-b opacity-50" />
        <div className="absolute -top-24 left-1/2 size-[28rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--accent)_20%,transparent),transparent_65%)] blur-3xl" />
      </div>

      <Container size="narrow" className="text-center">
        <p className="font-display text-6xl font-bold leading-none tracking-display text-foreground/10">
          404
        </p>
        <h1 className="-mt-6 text-3xl font-bold tracking-display sm:-mt-10 sm:text-4xl">
          This page isn’t in the directory
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
          The link may be outdated, or the listing may have been removed after
          failing re-verification.
        </p>

        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/">
              Back to home
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/contact">Report a broken link</Link>
          </Button>
        </div>

        <div className="mx-auto mt-12 grid max-w-lg grid-cols-1 gap-3 sm:grid-cols-3">
          {suggestions.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col items-center gap-2 rounded-2xl border border-border bg-elevated p-5 transition duration-300 hover:-translate-y-1 hover:border-border-strong hover:shadow-card"
            >
              <span className="grid size-9 place-items-center rounded-xl bg-surface text-foreground transition-colors group-hover:bg-accent-soft group-hover:text-accent-soft-foreground">
                <item.icon className="size-4" />
              </span>
              <span className="text-xs font-medium text-foreground">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
