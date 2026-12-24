"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, Send } from "lucide-react";

import { EnquiryFallback, Honeypot, useEnquiry } from "@/components/enquiry";
import { Button } from "@/components/ui/button";
import { Input, Select, Textarea } from "@/components/ui/input";

const topics = [
  "Agency listing application",
  "Correction to a listing",
  "Press or research",
  "Something else",
];

export function ContactForm() {
  const { status, values, onSubmit, reset } = useEnquiry("contact");

  return (
    <div className="rounded-2xl border border-border bg-elevated p-6 shadow-soft sm:rounded-3xl sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div
            key="sent"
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
              Message sent
            </h2>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
              We reply to every message within one business day, and answer
              questions about our ranking method in full, in writing.
            </p>
            <Button
              size="md"
              variant="outline"
              onClick={reset}
              className="mt-6"
            >
              Send another message
            </Button>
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
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-name"
                  className="text-xs font-medium text-foreground"
                >
                  Full name
                </label>
                <Input id="contact-name" name="name" autoComplete="name" required placeholder="Jane Whitfield" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-email"
                  className="text-xs font-medium text-foreground"
                >
                  Work email
                </label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  required
                  placeholder="jane@company.com"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-topic"
                className="text-xs font-medium text-foreground"
              >
                What’s this about?
              </label>
              <Select id="contact-topic" name="topic" required defaultValue="">
                <option value="" disabled>
                  Select a topic…
                </option>
                {topics.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-message"
                className="text-xs font-medium text-foreground"
              >
                Message
              </label>
              <Textarea
                id="contact-message"
                name="message"
                required
                placeholder="Tell us what you need…"
              />
            </div>

            {status === "error" ? <EnquiryFallback kind="contact" values={values} /> : null}

            <Button
              type="submit"
              size="lg"
              aria-disabled={status === "sending"}
              className="self-start"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="animate-spin" />
                  Sending message…
                </>
              ) : (
                <>
                  <Send />
                  Send message
                </>
              )}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
