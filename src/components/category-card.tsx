import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Category } from "@/lib/data/categories";

export function CategoryCard({
  category,
  href,
  className,
}: {
  category: Category;
  /** Defaults to the category ranking page. */
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href ?? `/categories/${category.slug}`}
      className={cn(
        "group flex h-full items-center gap-3.5 rounded-2xl border border-border bg-elevated p-4 transition-[border-color,box-shadow] duration-150 hover:border-border-strong hover:shadow-card",
        className,
      )}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-surface text-foreground transition-colors duration-300 group-hover:border-accent/40 group-hover:bg-accent-soft group-hover:text-accent-soft-foreground">
        <category.icon className="size-[1.125rem]" />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-foreground">
          {category.name}
        </span>
        <span className="mt-0.5 block text-xs text-muted-foreground">
          {category.agencies > 0
            ? `${category.agencies} vetted ${category.agencies === 1 ? "agency" : "agencies"}`
            : "Ranking in progress"}
        </span>
      </span>

      <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-foreground" />
    </Link>
  );
}
