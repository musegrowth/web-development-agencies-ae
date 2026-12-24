"use client";

import * as React from "react";
import { ArrowUpRight, Check, Copy, Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";

export function SummarizeWithChatGPT({
  prompt,
  url,
  className,
}: {
  /** Prompt template from the JSON. `{{URL}}` is replaced with the page URL. */
  prompt: string;
  url: string;
  className?: string;
}) {
  const [copied, setCopied] = React.useState(false);
  const [copyFailed, setCopyFailed] = React.useState(false);

  const resolved = React.useMemo(
    () => prompt.replaceAll("{{URL}}", url),
    [prompt, url],
  );

  const href = `https://chatgpt.com/?q=${encodeURIComponent(resolved)}`;

  const copy = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(resolved);
      setCopyFailed(false);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
  }, [resolved]);

  return (
    <section
      className={cn(
        "flex flex-col gap-4 rounded-2xl border border-accent/25 bg-accent-soft/50 p-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:rounded-3xl sm:p-6",
        className,
      )}
    >
      <div className="flex items-start gap-3.5">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-accent/30 bg-background text-accent">
          <Sparkles className="size-5" />
        </span>
        <div className="min-w-0">
          <h2 className="text-lg font-semibold text-foreground">
            Summarise this page with ChatGPT
          </h2>
          <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Open this ranking in ChatGPT with a prompt already written. It
            reads the list and hands you back a shortlist you can paste into a
            brief.
          </p>
        </div>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={copy}
          className="inline-flex h-10 items-center gap-1.5 rounded-sm border border-border-strong bg-background ps-3.5 pe-4 font-display text-sm font-semibold text-foreground transition-colors hover:border-accent/50 hover:text-accent [&_svg]:stroke-2"
        >
          {copied ? (
            <Check aria-hidden className="size-3.5 text-success" />
          ) : (
            <Copy aria-hidden className="size-3.5" />
          )}
          {copied ? "Prompt copied" : "Copy prompt"}
        </button>
        {/* Always rendered, so screen readers hear the result of the copy. */}
        <span role="status" className="sr-only">
          {copied ? "Prompt copied" : ""}
        </span>

        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-1.5 rounded-sm border border-transparent bg-primary ps-4 pe-3.5 font-display text-sm font-semibold text-primary-foreground transition-colors hover:bg-accent-strong [&_svg]:stroke-2"
        >
          Open in ChatGPT
          <ArrowUpRight aria-hidden className="size-3.5" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
      {copyFailed ? (
        <p role="alert" className="text-sm text-muted-foreground sm:basis-full">
          Prompt not copied. Use Open in ChatGPT instead.
        </p>
      ) : null}
    </section>
  );
}
