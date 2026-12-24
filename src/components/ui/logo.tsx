import Link from "next/link";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/data/site";

export function Logo({
  className,
  href = "/",
}: {
  className?: string;
  href?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={`${siteConfig.name} home page`}
      className={cn(
        "group inline-flex items-center gap-2 font-display text-lg font-bold text-foreground",
        className,
      )}
    >
      <span className="relative grid size-7 place-items-center rounded-[0.55rem] bg-primary text-primary-foreground transition-transform duration-300 group-hover:-rotate-6">
        {/* Khatam: the eight-point star of Islamic geometry. */}
        <svg aria-hidden viewBox="0 0 32 32" className="size-6 text-cta" fill="currentColor">
          <rect x="7.5" y="7.5" width="17" height="17" />
          <rect x="7.5" y="7.5" width="17" height="17" transform="rotate(45 16 16)" />
          <circle cx="16" cy="16" r="4.5" className="text-primary" />
        </svg>
      </span>
      <span className="leading-tight">
        {siteConfig.name}
        <span className="text-cta">.</span>
      </span>
    </Link>
  );
}
