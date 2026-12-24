"use client";

import * as React from "react";
import { Mail } from "lucide-react";

import { siteConfig } from "@/lib/data/site";
import {
  enquiryMailto,
  HONEYPOT_FIELD,
  type EnquiryKind,
  type EnquiryValues,
} from "@/lib/enquiry";
import { Button } from "@/components/ui/button";

type Status = "idle" | "sending" | "sent" | "error";

/** Shared submit logic: "sent" is only reached once the server confirms it. */
export function useEnquiry(kind: EnquiryKind) {
  const [status, setStatus] = React.useState<Status>("idle");
  const [values, setValues] = React.useState<EnquiryValues>({});

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const entries: EnquiryValues = {};
    new FormData(event.currentTarget).forEach((value, key) => {
      if (typeof value === "string") entries[key] = value;
    });
    setValues(entries);
    setStatus("sending");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, values: entries }),
      });
      setStatus(response.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  return { status, values, onSubmit, reset: () => setStatus("idle") };
}

/** Off-screen field that only bots fill in. */
export function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
      <label>
        Leave this empty
        <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

/** Shown when a submission could not be delivered: send it by email instead. */
export function EnquiryFallback({ kind, values }: { kind: EnquiryKind; values: EnquiryValues }) {
  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-3 rounded-2xl border border-danger/30 bg-danger/10 p-4 text-sm leading-relaxed text-foreground"
    >
      <p>
        We couldn’t send this from the website. Your answers are still here: open them as an
        email and press send, or write to{" "}
        <span className="font-medium wrap-anywhere">{siteConfig.email}</span>.
      </p>
      <Button asChild size="sm" variant="outline">
        <a href={enquiryMailto(kind, values)}>
          <Mail />
          Send by email instead
        </a>
      </Button>
    </div>
  );
}
