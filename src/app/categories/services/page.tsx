import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { pageMetadata } from "@/lib/metadata";
import { categories } from "@/lib/data/categories";
import { serviceHref, servicesByGroup } from "@/lib/directory";
import { PageHeader } from "@/components/layout/page-header";
import { Container, Section } from "@/components/ui/container";

export const metadata = pageMetadata({
  title: "Web Development Agencies in UAE by Service",
  description:
    "Find a UAE agency by service: ecommerce, Shopify, WordPress, Webflow, Laravel, React or SaaS. Web development is ranked now, with other lists in progress.",
  path: "/categories/services",
});

export default function DirectoryServicesPage() {
  return (
    <>
      <PageHeader
        title="Web Development Agencies by Service"
        description={`${categories.length} services, from company websites to custom web apps. Web development is live now, and the other lists are in progress.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Categories", href: "/categories" },
          { label: "Services" },
        ]}
      />

      <Section className="bg-background">
        <Container size="wide" className="flex flex-col gap-16">
          {servicesByGroup().map(({ group, services }) => (
            <section key={group} aria-label={group}>
              <h2 className="text-3xl font-bold leading-[1.1] tracking-display sm:text-4xl">{group}</h2>

              <ul className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {services.map((category) => (
                  <li key={category.slug}>
                    <Link
                      href={serviceHref(category.slug)}
                      className="group flex h-full flex-col rounded-2xl border border-border bg-elevated p-6 transition-[border-color,box-shadow] duration-150 hover:border-accent/40 hover:shadow-card"
                    >
                      <span className="grid size-11 place-items-center rounded-xl bg-accent text-accent-foreground">
                        <category.icon aria-hidden className="size-5" />
                      </span>

                      <span className="mt-5 font-display text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-accent">
                        {category.name} agencies
                      </span>
                      <span className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                        {category.description}
                      </span>

                      <span className="mt-auto flex items-center justify-between gap-3 pt-6 text-sm">
                        <span
                          className={
                            category.agencies > 0
                              ? "font-semibold text-foreground"
                              : "text-muted-foreground"
                          }
                        >
                          {category.agencies > 0
                            ? `${category.agencies} ranked ${category.agencies === 1 ? "agency" : "agencies"}`
                            : "Ranking in progress"}
                        </span>
                        <ArrowRight
                          aria-hidden
                          className="size-4 text-muted-foreground transition-[translate,color] duration-200 group-hover:translate-x-0.5 group-hover:text-accent"
                        />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </Container>
      </Section>
    </>
  );
}
