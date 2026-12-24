import Link from "next/link";
import { Clock, FileText } from "lucide-react";

import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/layout/page-header";
import { ContactForm } from "@/components/contact-form";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Talk to the editors at Web Development Agencies AE. Questions about hiring a web development agency, listings, or our ranking method get a reply within one business day.",
  path: "/contact",
  noindex: true,
});

const channels = [
  {
    title: "Listing corrections",
    value: "Submit a correction",
    href: "/how-we-rank#verification",
    description: "Corrections are actioned within 48 hours of verification.",
    icon: FileText,
  },
  {
    title: "Response times",
    value: "1 business day",
    href: "/how-we-rank",
    description: "Ranking questions answered in full, in writing.",
    icon: Clock,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Talk to a person, not a form queue"
        description="Every message is read by an editor. Questions about hiring a web development agency, ranking questions, and correction requests all land in the same inbox."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <Section className="bg-background">
        <Container size="wide">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12">
            <ContactForm />

            <aside className="flex flex-col gap-4">
              {channels.map((channel, index) => (
                <Reveal key={channel.title} delay={index * 0.08}>
                  <Link
                    href={channel.href}
                    className="group flex gap-3.5 rounded-2xl border border-border bg-elevated p-5 transition duration-300 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-card"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-surface text-foreground transition-colors group-hover:bg-accent-soft group-hover:text-accent-soft-foreground">
                      <channel.icon className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">
                        {channel.title}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-foreground wrap-anywhere">
                        {channel.value}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {channel.description}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
