import { NextResponse } from "next/server";

import { siteConfig } from "@/lib/data/site";
import {
  enquiryForms,
  enquiryText,
  HONEYPOT_FIELD,
  MAX_FIELD_LENGTH,
  type EnquiryKind,
  type EnquiryValues,
} from "@/lib/enquiry";

const EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

/**
 * Emails a form submission to the team through Resend. Settings are in
 * `.env.example`. Until they are set this answers 503, and the form offers the
 * visitor a ready-written email instead of a false "sent" message.
 */
export async function POST(request: Request) {
  let data: unknown;
  try {
    data = await request.json();
  } catch {
    return fail("invalid_request", 400);
  }
  if (typeof data !== "object" || data === null) return fail("invalid_request", 400);

  const { kind, values: raw } = data as { kind?: unknown; values?: unknown };
  if (typeof kind !== "string" || !Object.hasOwn(enquiryForms, kind)) {
    return fail("invalid_request", 400);
  }
  if (typeof raw !== "object" || raw === null) return fail("invalid_request", 400);
  const form = enquiryForms[kind as EnquiryKind];
  const input = raw as Record<string, unknown>;

  // Bots get a normal answer, and nothing is sent.
  if (input[HONEYPOT_FIELD]) return NextResponse.json({ ok: true });

  const values: EnquiryValues = {};
  for (const field of form.fields) {
    const value = typeof input[field.name] === "string" ? (input[field.name] as string).trim() : "";
    if (field.required && !value) return fail("missing_field", 400);
    if (value.length > MAX_FIELD_LENGTH) return fail("too_long", 400);
    values[field.name] = value;
  }
  const email = values.email ?? "";
  if (!EMAIL.test(email)) return fail("invalid_email", 400);

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM;
  if (!apiKey || !from) return fail("not_configured", 503);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [process.env.ENQUIRY_TO || siteConfig.email],
        reply_to: email,
        subject: `${form.subject} | ${siteConfig.name}`,
        text: enquiryText(kind as EnquiryKind, values),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("Enquiry email rejected:", response.status, await response.text());
      return fail("send_failed", 502);
    }
  } catch (error) {
    console.error("Enquiry email failed:", error);
    return fail("send_failed", 502);
  }
  return NextResponse.json({ ok: true });
}
