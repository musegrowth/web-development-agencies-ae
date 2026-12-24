"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Building2, LayoutGrid, Search } from "lucide-react";

import { cn } from "@/lib/utils";
import type { SearchItem } from "@/lib/search-items";

/** Where a free-text search lands: every agency, filtered by the query. */
const RESULTS_PATH = "/agencies";

const MAX_SPECIALISMS = 4;
const MAX_AGENCIES = 5;

type SiteSearchProps = {
  items: SearchItem[];
  /** "nav" is the compact desktop field; "menu" fills the mobile menu. */
  variant?: "nav" | "menu";
  /** Called after a result is picked, e.g. to close the mobile menu. */
  onNavigate?: () => void;
  className?: string;
};

export function SiteSearch({ items, variant = "nav", onNavigate, className }: SiteSearchProps) {
  const router = useRouter();
  const listId = React.useId();
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [query, setQuery] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(-1);

  // Ctrl+K / Cmd+K focuses the desktop field from anywhere on the page.
  React.useEffect(() => {
    if (variant !== "nav") return;
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [variant]);

  const results = React.useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return [];
    const match = (item: SearchItem) => item.haystack.includes(needle);
    return [
      ...items.filter((i) => i.kind === "specialism" && match(i)).slice(0, MAX_SPECIALISMS),
      ...items.filter((i) => i.kind === "agency" && match(i)).slice(0, MAX_AGENCIES),
    ];
  }, [items, query]);

  const showList = open && query.trim().length > 0;

  const go = (href: string) => {
    setOpen(false);
    setQuery("");
    setActive(-1);
    inputRef.current?.blur();
    onNavigate?.();
    router.push(href);
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const picked = results[active];
    if (picked) return go(picked.href);
    const q = query.trim();
    go(q ? `${RESULTS_PATH}?q=${encodeURIComponent(q)}` : RESULTS_PATH);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActive((index) => (results.length ? (index + 1) % results.length : -1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) =>
        results.length ? (index <= 0 ? results.length - 1 : index - 1) : -1,
      );
    } else if (event.key === "Escape") {
      setOpen(false);
      setActive(-1);
    }
  };

  const optionId = (index: number) => `${listId}-option-${index}`;
  const specialisms = results.filter((r) => r.kind === "specialism");
  const agencies = results.filter((r) => r.kind === "agency");

  const renderOption = (item: SearchItem) => {
    const index = results.indexOf(item);
    const Icon = item.kind === "specialism" ? LayoutGrid : Building2;
    return (
      <li
        key={`${item.kind}-${item.href}-${item.label}`}
        id={optionId(index)}
        role="option"
        aria-selected={index === active}
        onMouseDown={(event) => event.preventDefault()}
        onClick={() => go(item.href)}
        onMouseEnter={() => setActive(index)}
        className={cn(
          "flex cursor-pointer items-center gap-3 rounded-md px-3 py-2",
          index === active ? "bg-accent-soft" : "hover:bg-surface",
        )}
      >
        {item.logoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element -- 28px logo mark
          <img
            src={item.logoUrl}
            alt={`${item.label} logo`}
            width={28}
            height={28}
            className="size-7 shrink-0 rounded-md border border-border object-cover"
          />
        ) : (
          <span
            className={cn(
              "grid size-7 shrink-0 place-items-center rounded-md",
              item.kind === "specialism"
                ? "bg-accent text-accent-foreground"
                : "bg-cta-soft text-cta-soft-foreground",
            )}
          >
            <Icon aria-hidden className="size-3.5" />
          </span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold text-foreground">
            {item.label}
          </span>
          <span className="block truncate text-xs text-muted-foreground">{item.meta}</span>
        </span>
      </li>
    );
  };

  const isNav = variant === "nav";

  return (
    <form
      role="search"
      action={RESULTS_PATH}
      method="get"
      onSubmit={onSubmit}
      className={cn("relative text-left", className)}
    >
      <label htmlFor={`${listId}-input`} className="sr-only">
        Search web development agencies and services
      </label>

      <div
        className={cn(
          "flex items-center gap-2 rounded-md border border-border bg-surface transition-[border-color,box-shadow] duration-150 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20",
          isNav ? "h-9 px-3" : "h-12 px-4",
        )}
      >
        <Search aria-hidden className="size-4 shrink-0 text-muted-foreground" />
        <input
          ref={inputRef}
          id={`${listId}-input`}
          name="q"
          type="search"
          autoComplete="off"
          enterKeyHint="search"
          spellCheck={false}
          role="combobox"
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 && showList ? optionId(active) : undefined}
          placeholder={isNav ? "Search agencies" : "Search agencies or services"}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={onKeyDown}
          className={cn(
            "min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden",
            isNav ? "text-sm" : "text-base",
          )}
        />
      </div>

      {showList ? (
        <div
          className={cn(
            "absolute top-full z-50 mt-2 overflow-hidden rounded-lg border border-border bg-elevated p-2 shadow-lift",
            isNav ? "right-0 w-[24rem]" : "inset-x-0",
          )}
        >
          {results.length ? (
            <ul id={listId} role="listbox" aria-label="Suggestions" className="flex flex-col">
              {specialisms.length ? (
                <li role="presentation" className="px-3 pb-1 pt-2 text-overline text-muted-foreground">
                  Services
                </li>
              ) : null}
              {specialisms.map(renderOption)}
              {agencies.length ? (
                <li role="presentation" className="px-3 pb-1 pt-3 text-overline text-muted-foreground">
                  Agencies
                </li>
              ) : null}
              {agencies.map(renderOption)}
            </ul>
          ) : (
            <p id={listId} className="px-3 py-3 text-sm text-muted-foreground">
              No exact match. Press Enter to search all agencies for “{query.trim()}”.
            </p>
          )}
        </div>
      ) : null}
    </form>
  );
}
