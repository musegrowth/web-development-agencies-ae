import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

/** Icon + big value + label, used in the stat rows on directory and agency pages. Render inside a <dl>. */
export function StatTile({
  icon: Icon,
  label,
  value,
  hint,
  className,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  hint?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-start gap-3 rounded-2xl border border-border bg-elevated p-4 sm:flex-row sm:gap-4 sm:p-5",
        className,
      )}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-soft-foreground">
        <Icon aria-hidden className="size-5" />
      </span>
      <div className="min-w-0">
        <dt className="text-sm text-muted-foreground">{label}</dt>
        <dd className="mt-1 font-display text-2xl font-bold leading-tight sm:text-3xl tracking-display text-foreground">
          {value}
        </dd>
        {hint ? <dd className="mt-1 text-xs text-muted-foreground">{hint}</dd> : null}
      </div>
    </div>
  );
}
