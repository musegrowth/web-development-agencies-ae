import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";

import { cn } from "@/lib/utils";

export function RelatedListicles({
  categoryName,
  items,
  className,
}: {
  categoryName: string;
  items: { slug: string; name: string; count: number }[];
  className?: string;
}) {
  if (!items.length) return null;

  return (
    <section
      className={cn(
        "rounded-2xl border border-border bg-elevated p-5 sm:rounded-3xl sm:p-6",
        className,
      )}
    >
      <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
        <Layers className="size-4 text-accent" />
        Related in {categoryName}
      </h2>
      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
        Adjacent sub-categories buyers shortlist alongside this one.
      </p>

      <ul className="mt-4 flex flex-col gap-1">
        {items.map((item) => (
          <li key={item.slug}>
            <Link
              href={`/categories/${item.slug}`}
              className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-surface"
            >
              <span className="min-w-0 flex-1 truncate text-sm text-foreground transition-colors group-hover:text-accent">
                {item.name}
              </span>
              <span className="flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground">
                {item.count}
                <ArrowRight className="size-3 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
