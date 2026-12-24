import { faqs } from "@/lib/data/marketing";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { ContactBanner, type ContactBannerCopy } from "@/components/sections/contact-banner";

export function FAQ({
  items = faqs,
  title = "FAQs",
  description,
  className,
  banner,
}: {
  items?: { question: string; answer: string }[];
  title?: string;
  description?: string;
  className?: string;
  /** Copy for the contact banner under the questions. */
  banner?: ContactBannerCopy;
}) {
  if (!items.length) return null;

  return (
    <Section id="faq" className={className ?? "bg-background"}>
      <Container className="max-w-4xl">
        <Reveal>
          <h2 className="text-balance text-3xl font-bold leading-[1.1] tracking-display sm:text-4xl text-foreground">
            {title}
          </h2>
          {description ? (
            <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
              {description}
            </p>
          ) : null}
        </Reveal>

        <Reveal className="mt-8 sm:mt-10">
          <Accordion type="single" collapsible className="flex flex-col">
            {items.map((faq, index) => (
              <AccordionItem key={faq.question} value={`item-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>

        <ContactBanner {...banner} />
      </Container>
    </Section>
  );
}
