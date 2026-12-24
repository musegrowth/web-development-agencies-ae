"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

export type ChartKey = "rating" | "reviews" | "team" | "years";

export type ChartSeries = { key: ChartKey; label: string; color: string };

export type ChartGroup = {
  slug: string;
  name: string;
  href: string;
  /** `height` is on the 0 to 10 axis; `text` is the real figure shown to readers. */
  values: Record<ChartKey, { height: number; text: string }>;
};

const TICKS = [10, 8, 6, 4, 2, 0];
const PANEL_WIDTH = 224;

export function TrackRecordChart({
  series,
  groups,
}: {
  series: ChartSeries[];
  groups: ChartGroup[];
}) {
  const frameRef = React.useRef<HTMLDivElement>(null);
  const [active, setActive] = React.useState<{ slug: string; left: number } | null>(null);
  const activeGroup = groups.find((group) => group.slug === active?.slug);

  /** Puts the panel beside the hovered agency, on whichever side has room. */
  function show(slug: string, target: HTMLElement) {
    const frame = frameRef.current?.getBoundingClientRect();
    if (!frame) return;
    const box = target.getBoundingClientRect();
    const middle = box.left + box.width / 2 - frame.left;
    const right = middle + 36;
    const left = right + PANEL_WIDTH <= frame.width ? right : middle - 36 - PANEL_WIDTH;
    setActive({ slug, left: Math.max(0, Math.min(left, frame.width - PANEL_WIDTH)) });
  }

  return (
    <div className="mt-8">
      <ul className="flex flex-wrap gap-x-6 gap-y-2" aria-label="What each colour shows">
        {series.map((item) => (
          <li key={item.key} className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <span aria-hidden className="size-2.5 rounded-full" style={{ background: item.color }} />
            {item.label}
          </li>
        ))}
      </ul>

      <div ref={frameRef} className="relative mt-8">
        <div className="overflow-x-auto" onScroll={() => setActive(null)}>
          <div className="min-w-[44rem] pt-2">
            <div className="relative h-72 pl-9">
              <div aria-hidden className="absolute inset-0">
                {TICKS.map((tick) => (
                  <div
                    key={tick}
                    className="absolute inset-x-0 flex items-center"
                    style={{ bottom: `${tick * 10}%` }}
                  >
                    <span className="absolute left-0 w-5 text-right text-xs tabular-nums text-muted-foreground">
                      {tick}
                    </span>
                    <span
                      className={cn(
                        "absolute left-9 right-0 border-t",
                        tick === 0 ? "border-border-strong" : "border-border",
                      )}
                    />
                  </div>
                ))}
              </div>

              <div className="relative flex h-full">
                {groups.map((group) => (
                  <div
                    key={group.slug}
                    role="img"
                    tabIndex={0}
                    aria-label={`${group.name}: ${series
                      .map((item) => `${item.label} ${group.values[item.key].text}`)
                      .join(", ")}`}
                    onPointerEnter={(event) => show(group.slug, event.currentTarget)}
                    onPointerLeave={(event) => {
                      if (event.pointerType === "mouse") setActive(null);
                    }}
                    onFocus={(event) => show(group.slug, event.currentTarget)}
                    onBlur={() => setActive(null)}
                    className={cn(
                      "flex h-full flex-1 items-end justify-center gap-1 rounded-t-lg transition-[background-color,opacity] duration-150",
                      active?.slug === group.slug && "bg-surface-2/70",
                      active && active.slug !== group.slug && "opacity-50",
                    )}
                  >
                    {series.map((item) => (
                      <span
                        key={item.key}
                        className="w-2.5 rounded-t"
                        style={{
                          height: `${group.values[item.key].height * 10}%`,
                          background: item.color,
                        }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex pl-9 pt-3">
              {groups.map((group) => (
                <Link
                  key={group.slug}
                  href={group.href}
                  className="flex-1 px-1 text-center font-display text-sm font-semibold leading-snug text-foreground hover:text-accent"
                >
                  {group.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {active && activeGroup ? (
          <div
            aria-hidden
            className="pointer-events-none absolute top-4 z-10 rounded-xl border border-border bg-elevated p-4 shadow-lift"
            style={{ left: active.left, width: PANEL_WIDTH }}
          >
            <p className="font-display text-sm font-semibold text-foreground">{activeGroup.name}</p>
            <ul className="mt-2.5 space-y-1.5">
              {series.map((item) => (
                <li key={item.key} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="h-0.5 w-3 rounded-full" style={{ background: item.color }} />
                  {item.label}
                  <span className="ml-auto font-semibold tabular-nums text-foreground">
                    {activeGroup.values[item.key].text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      <p className="mt-3 text-xs text-muted-foreground sm:hidden">
        Swipe the chart sideways to see every agency.
      </p>

      <details className="group mt-6 border-t border-border pt-5">
        <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 font-display text-sm font-semibold text-accent [&::-webkit-details-marker]:hidden">
          See the exact figures
          <ChevronDown className="size-4 transition-transform duration-150 group-open:rotate-180" aria-hidden />
        </summary>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <caption className="sr-only">Exact figures behind the chart</caption>
            <thead>
              <tr className="border-b border-border text-xs text-muted-foreground">
                <th scope="col" className="py-2.5 pr-4 font-semibold">Agency</th>
                {series.map((item) => (
                  <th key={item.key} scope="col" className="px-4 py-2.5 font-semibold">{item.label}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {groups.map((group) => (
                <tr key={group.slug}>
                  <th scope="row" className="py-2.5 pr-4 font-semibold text-foreground">{group.name}</th>
                  {series.map((item) => (
                    <td key={item.key} className="px-4 py-2.5 tabular-nums text-foreground">
                      {group.values[item.key].text}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
