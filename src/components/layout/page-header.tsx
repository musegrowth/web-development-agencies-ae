import * as React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { siteConfig } from "@/lib/data/site";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";

type Crumb = { label: string; href?: string };

type PageHeaderProps = {
  title: React.ReactNode;
  description?: React.ReactNode;
  breadcrumbs?: Crumb[];
  actions?: React.ReactNode;
  children?: React.ReactNode;
  align?: "left" | "center";
  /** Less space and a smaller phone heading, for pages where a list follows. */
  compact?: boolean;
  className?: string;
};

export function PageHeader({
  title,
  description,
  breadcrumbs,
  actions,
  children,
  align = "left",
  compact = false,
  className,
}: PageHeaderProps) {
  // The same trail as the visible one, so Google can show it above the result.
  const trail = breadcrumbs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.label,
          ...(crumb.href ? { item: `${siteConfig.url}${crumb.href}` } : {}),
        })),
      }
    : undefined;

  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-border pb-14 pt-28 sm:pb-16 sm:pt-36",
        compact && "pb-6 pt-24 sm:pb-8 sm:pt-32",
        className,
      )}
    >
      {trail ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(trail).replace(/</g, "\\u003c") }}
        />
      ) : null}
      <Container size="wide">
        {breadcrumbs?.length ? (
          <nav aria-label="Breadcrumb" className={compact ? "mb-3 sm:mb-4" : "mb-6"}>
            <ol className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
              {breadcrumbs.map((crumb, index) => (
                <li
                  key={`${crumb.label}-${index}`}
                  className={cn(
                    "flex items-center gap-1",
                    // Keep a long trail on one line on phones: home, parent, current page.
                    compact && index > 0 && index < breadcrumbs.length - 2 && "max-sm:hidden",
                  )}
                >
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="transition-colors hover:text-foreground"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-foreground">{crumb.label}</span>
                  )}
                  {index < breadcrumbs.length - 1 ? (
                    <ChevronRight className="size-3" />
                  ) : null}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        {/* The heading gets the full width; buttons sit beside the description, not the heading. */}
        <h1
          className={cn(
            "max-w-6xl text-balance text-4xl font-bold leading-[1.1] tracking-display lg:text-6xl",
            compact && "text-3xl sm:text-4xl lg:text-5xl",
            align === "center" && "mx-auto text-center",
          )}
        >
          {title}
        </h1>

        {description || actions ? (
          <div
            className={cn(
              "mt-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between",
              compact && "mt-3 sm:mt-4",
              align === "center" && "items-center text-center lg:flex-col lg:items-center",
            )}
          >
            {description ? (
              <p
                className={cn(
                  "max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground",
                  compact && "text-base sm:text-lg",
                  align === "center" && "mx-auto",
                )}
              >
                {description}
              </p>
            ) : null}

            {actions ? <div className="flex shrink-0 flex-wrap gap-3">{actions}</div> : null}
          </div>
        ) : null}

        {children ? <div className={compact ? "mt-5 sm:mt-6" : "mt-10"}>{children}</div> : null}
      </Container>
    </section>
  );
}
