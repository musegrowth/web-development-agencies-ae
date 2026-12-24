"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";

import { siteConfig } from "@/lib/data/site";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="relative overflow-hidden py-32 sm:py-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-pattern mask-fade-b opacity-50" />
        <div className="absolute -top-24 left-1/2 size-[28rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--accent)_20%,transparent),transparent_65%)] blur-3xl" />
      </div>

      <Container size="narrow" className="text-center">
        <h1 className="text-3xl font-bold tracking-display sm:text-4xl">
          This page didn’t load
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
          Refresh the page or try again in a minute. If it keeps happening,
          email{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="font-medium text-foreground underline underline-offset-4"
          >
            {siteConfig.email}
          </a>
          .
        </p>

        <div className="mt-9 flex justify-center">
          <Button size="lg" onClick={reset}>
            <RotateCcw />
            Try again
          </Button>
        </div>
      </Container>
    </section>
  );
}
