import * as React from "react";
import { Globe, type LucideProps } from "lucide-react";

import { cn } from "@/lib/utils";
import type { AgencyLink, PlatformKey } from "@/lib/listicle/types";

/* -------------------------------------------------------------------------- */
/*  Platform marks                                                            */
/*                                                                            */
/*  Each icon inherits `currentColor`; the wrapper sets the platform colour.   */
/*  Only links present in the JSON render.                                    */
/* -------------------------------------------------------------------------- */

type IconProps = React.SVGProps<SVGSVGElement>;

function LinkedInIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13Zm1.78 13.02H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

/** Simplified Clutch mark: the open ring with its centre dot. */
function ClutchIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path
        d="M18.9 16.2a7.2 7.2 0 1 1 0-8.4"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="2.9" fill="currentColor" />
    </svg>
  );
}

/** Simplified DesignRush mark: the forward chevron inside a rounded tile. */
function DesignRushIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="5.5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M8.6 7.6h3.6a4.4 4.4 0 0 1 0 8.8H8.6V7.6Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WebsiteIcon(props: IconProps) {
  return <Globe aria-hidden {...(props as LucideProps)} />;
}

const PLATFORM_ICONS: Record<
  PlatformKey,
  (props: IconProps) => React.JSX.Element
> = {
  website: WebsiteIcon,
  linkedin: LinkedInIcon,
  clutch: ClutchIcon,
  designrush: DesignRushIcon,
};

/** Brand colours for each platform link. */
const ACTIVE_TONE: Record<PlatformKey, string> = {
  website: "text-accent hover:bg-accent-soft",
  linkedin: "text-[#0A66C2] hover:bg-[#0A66C2]/10",
  clutch: "text-[#E0402F] hover:bg-[#E0402F]/10",
  designrush: "text-[#D2691E] hover:bg-[#D2691E]/10",
};

export function PlatformLinks({
  links,
  agencyName,
  className,
}: {
  links: AgencyLink[];
  agencyName: string;
  className?: string;
}) {
  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {/* Every platform always shows. One with a URL on file is a link; one
          without is a plain icon until the URL is added. */}
      {links.map((link) => {
          const Icon = PLATFORM_ICONS[link.key];

          if (!link.active) {
            return (
              <li key={link.key}>
                <span
                  title={`${agencyName} ${link.label.toLowerCase()}`}
                  className={cn(
                    "relative z-10 grid size-7 place-items-center rounded-lg",
                    ACTIVE_TONE[link.key].split(" ")[0],
                  )}
                >
                  <Icon aria-hidden className="size-4" />
                  <span className="sr-only">
                    {agencyName} {link.label.toLowerCase()}
                  </span>
                </span>
              </li>
            );
          }

          return (
            <li key={link.key}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer nofollow"
                title={`${agencyName} on ${link.label}`}
                className={cn(
                  "relative z-10 grid size-7 place-items-center rounded-lg transition-colors duration-150",
                  ACTIVE_TONE[link.key],
                )}
              >
                <Icon className="size-4" />
                <span className="sr-only">
                  {agencyName} on {link.label} (opens in a new tab)
                </span>
              </a>
            </li>
          );
        })}
    </ul>
  );
}
