import Link from "next/link";
import { MapPin } from "lucide-react";

import { cn } from "@/lib/utils";
import { serviceHref } from "@/lib/directory";
import { cityPages, getListicle } from "@/lib/listicle";

/** Links between the UAE ranking and its city pages. Hidden when there are none. */
export function CityNav({
  slug = "web-development",
  current,
  className,
}: {
  slug?: string;
  /** City slug of the page being viewed, or "uae" for the full ranking. */
  current?: string;
  className?: string;
}) {
  const pages = cityPages().filter((page) => page.slug === slug);
  if (pages.length === 0) return null;

  const items = [
    {
      key: "uae",
      label: "All UAE",
      href: serviceHref(slug),
      count: getListicle(slug)?.agencies.length ?? 0,
    },
    ...pages.map(({ city, count }) => ({
      key: city.slug,
      label: city.name,
      href: `${serviceHref(slug)}/${city.slug}`,
      count,
    })),
  ];

  return (
    <nav aria-label="Rankings by city" className={className}>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => {
          const active = item.key === current;
          return (
            <li key={item.key}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 sm:gap-2 sm:px-3.5 text-sm font-medium transition-colors",
                  active
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-border bg-elevated text-foreground hover:border-accent/50 hover:text-accent",
                )}
              >
                <MapPin aria-hidden className="size-3.5 max-sm:hidden" />
                {item.label}
                <span className={cn("text-xs tabular-nums", active ? "" : "text-muted-foreground")}>
                  {item.count}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
