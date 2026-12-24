import { siteConfig } from "@/lib/data/site";

/** Every form on the site: its email subject and the fields it sends, in order. */
export const enquiryForms = {
  contact: {
    subject: "Website message",
    fields: [
      { name: "name", label: "Name", required: true },
      { name: "email", label: "Email", required: true },
      { name: "topic", label: "Topic", required: true },
      { name: "message", label: "Message", required: true },
    ],
  },
  project: {
    subject: "New project brief",
    fields: [
      { name: "name", label: "Name", required: true },
      { name: "email", label: "Email", required: true },
      { name: "company", label: "Company", required: true },
      { name: "role", label: "Role", required: false },
      { name: "capability", label: "Service", required: true },
      { name: "budget", label: "Budget", required: true },
      { name: "timeline", label: "Timeline", required: true },
      { name: "nda", label: "NDA required", required: false },
      { name: "description", label: "Project", required: true },
    ],
  },
  newsletter: {
    subject: "Newsletter sign-up",
    fields: [{ name: "email", label: "Email", required: true }],
  },
} as const;

export type EnquiryKind = keyof typeof enquiryForms;
export type EnquiryValues = Record<string, string>;

/** Hidden from people; a value here means a bot filled the form in. */
export const HONEYPOT_FIELD = "website";
export const MAX_FIELD_LENGTH = 5000;

/** Plain-text email body: one "Label: value" block per answered field. */
export function enquiryText(kind: EnquiryKind, values: EnquiryValues): string {
  return enquiryForms[kind].fields
    .filter((field) => values[field.name]?.trim())
    .map((field) => `${field.label}: ${values[field.name]!.trim()}`)
    .join("\n\n");
}

/** Opens the visitor's own email app with the whole form already written. */
export function enquiryMailto(kind: EnquiryKind, values: EnquiryValues): string {
  const subject = encodeURIComponent(enquiryForms[kind].subject);
  // Email apps drop very long links, so the text is capped.
  const body = encodeURIComponent(enquiryText(kind, values).slice(0, 1500));
  return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
}
