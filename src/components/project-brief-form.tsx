"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2, Send } from "lucide-react";

import { categories } from "@/lib/data/categories";
import { EnquiryFallback, Honeypot, useEnquiry } from "@/components/enquiry";
import { Button } from "@/components/ui/button";
import { Input, Select, Textarea } from "@/components/ui/input";

const budgets = [
  "Under AED 40,000",
  "AED 40,000–100,000",
  "AED 100,000–200,000",
  "AED 200,000–400,000",
  "AED 400,000–1 million",
  "Over AED 1 million",
];

const timelines = [
  "Immediately",
  "Within 1 month",
  "1–3 months",
  "3–6 months",
  "Exploring options",
];

function Field({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={htmlFor}
        className="text-xs font-medium text-foreground"
      >
        {label}
      </label>
      {children}
      {hint ? (
        <p id={`${htmlFor}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function ProjectBriefForm() {
  const { status, values, onSubmit, reset } = useEnquiry("project");

  return (
    <div className="rounded-2xl border border-border bg-elevated p-6 shadow-soft sm:rounded-3xl sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12, transition: { duration: 0.15 } }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center py-10 text-center"
          >
            <span className="grid size-14 place-items-center rounded-2xl bg-success-soft text-success">
              <CheckCircle2 className="size-7" />
            </span>
            <h2
              ref={(node) => node?.focus()}
              tabIndex={-1}
              className="mt-6 text-lg font-semibold text-foreground outline-none"
            >
              Project submitted
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
              An editor reviews every project personally. You’ll get a matched
              shortlist of web agencies with verification notes within two
              business days. Nothing reaches an agency until you approve the
              shortlist.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="md">
                <Link href="/categories/services">
                  Browse the rankings meanwhile
                  <ArrowRight />
                </Link>
              </Button>
              <Button
                size="md"
                variant="outline"
                onClick={reset}
              >
                Submit another project
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onSubmit={onSubmit}
            className="relative flex flex-col gap-5"
          >
            <Honeypot />
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" htmlFor="name">
                <Input id="name" name="name" autoComplete="name" required placeholder="Jane Whitfield" />
              </Field>
              <Field label="Work email" htmlFor="email">
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  required
                  placeholder="jane@company.com"
                />
              </Field>
              <Field label="Company" htmlFor="company">
                <Input id="company" name="company" autoComplete="organization" required placeholder="Your company" />
              </Field>
              <Field label="Your role (optional)" htmlFor="role">
                <Input id="role" name="role" autoComplete="organization-title" placeholder="Marketing Manager" />
              </Field>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              <Field label="Service needed" htmlFor="capability">
                <Select id="capability" name="capability" required defaultValue="">
                  <option value="" disabled>
                    Select…
                  </option>
                  {categories.map((category) => (
                    <option key={category.slug} value={category.name}>
                      {category.name}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Budget range" htmlFor="budget">
                <Select id="budget" name="budget" required defaultValue="">
                  <option value="" disabled>
                    Select…
                  </option>
                  {budgets.map((budget) => (
                    <option key={budget} value={budget}>
                      {budget}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Timeline" htmlFor="timeline">
                <Select id="timeline" name="timeline" required defaultValue="">
                  <option value="" disabled>
                    Select…
                  </option>
                  {timelines.map((timeline) => (
                    <option key={timeline} value={timeline}>
                      {timeline}
                    </option>
                  ))}
                </Select>
              </Field>
            </div>

            <Field
              label="Project description"
              htmlFor="description"
              hint="What you’re building, who it’s for, what exists today, and what success looks like."
            >
              <Textarea
                id="description"
                aria-describedby="description-hint"
                name="description"
                required
                placeholder="We need a bilingual English and Arabic website with online booking for our three clinics in Dubai…"
              />
            </Field>

            <div className="flex items-start gap-2.5 rounded-2xl border border-border bg-surface p-4">
              <input
                id="nda"
                name="nda"
                value="Yes"
                type="checkbox"
                className="mt-0.5 size-4 shrink-0 rounded border-border accent-[var(--primary)]"
              />
              <label
                htmlFor="nda"
                className="text-xs leading-relaxed text-muted-foreground"
              >
                This project requires an NDA before agency introductions. We
                will collect signatures before sharing any detail.
              </label>
            </div>

            {status === "error" ? <EnquiryFallback kind="project" values={values} /> : null}

            <div className="flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-relaxed text-muted-foreground sm:max-w-xs">
                By submitting you agree to our{" "}
                <Link
                  href="/terms"
                  className="text-foreground underline underline-offset-2"
                >
                  terms
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy"
                  className="text-foreground underline underline-offset-2"
                >
                  privacy policy
                </Link>
                . We never sell your details to agencies.
              </p>

              <Button
                type="submit"
                size="lg"
                aria-disabled={status === "sending"}
                className="shrink-0"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="animate-spin" />
                    Submitting project…
                  </>
                ) : (
                  <>
                    <Send />
                    Submit a project
                  </>
                )}
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
