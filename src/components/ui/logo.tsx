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
        "group inline-flex items-center gap-2 font-display text-[0.9375rem] font-bold text-foreground sm:text-lg",
        className,
      )}
    >
      <span className="relative grid size-7 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:-rotate-6">
        {/* Two code brackets, locked together. Same mark as app/icon1.svg. */}
        <svg aria-hidden viewBox="0 0 32 32" className="size-7">
          <path d="M14.6 6.6 7.4 14.4l7.2 7.8M17.4 9.8l7.2 7.8-7.2 7.8" fill="none" stroke="currentColor" strokeWidth="4.6" />
        </svg>
      </span>
      <span className="leading-tight min-[360px]:whitespace-nowrap">
        {siteConfig.name}
        <span className="text-cta">.</span>
      </span>
    </Link>
  );
}
