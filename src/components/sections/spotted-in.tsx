import Image from "next/image";

import { Container, Section } from "@/components/ui/container";
import { Stagger, StaggerItem } from "@/components/ui/reveal";

/** Public places where a buyer can check an agency, each with its own site icon. */
const SOURCES: { name: string; logos: { src: string; alt: string }[] }[] = [
  { name: "Clutch", logos: [{ src: "/sources/clutch.png", alt: "Clutch logo" }] },
  { name: "Google Maps", logos: [{ src: "/sources/googlemaps.png", alt: "Google Maps logo" }] },
  { name: "Awwwards", logos: [{ src: "/sources/awwwards.png", alt: "Awwwards logo" }] },
  { name: "Behance", logos: [{ src: "/sources/behance.png", alt: "Behance logo" }] },
  {
    name: "App Store / Play",
    logos: [
      { src: "/sources/appstore.png", alt: "Apple App Store logo" },
      { src: "/sources/googleplay.png", alt: "Google Play logo" },
    ],
  },
];

export function SpottedIn() {
  return (
    <Section id="spotted-in" aria-labelledby="spotted-in-heading" className="bg-background">
      <Container size="wide">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="spotted-in-heading"
            className="text-overline font-semibold uppercase text-muted-foreground"
          >
            Where to check an agency
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Our ratings and rates come from Clutch. These public sources are worth opening before you sign.
          </p>
        </div>

        <Stagger
          stagger={0.04}
          className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5"
        >
          {SOURCES.map((source) => (
            <StaggerItem key={source.name}>
              <div className="flex h-14 items-center justify-center gap-2.5 rounded-xl border border-border bg-elevated px-4 text-sm font-semibold text-foreground shadow-soft transition-[border-color,box-shadow] duration-150 hover:border-accent/40 hover:shadow-card">
                <span className="flex shrink-0 items-center gap-1">
                  {source.logos.map((logo) => (
                    <Image
                      key={logo.src}
                      src={logo.src}
                      alt={logo.alt}
                      width={22}
                      height={22}
                      className="size-[1.375rem] rounded-[5px] object-contain"
                    />
                  ))}
                </span>
                <span className="truncate">{source.name}</span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
