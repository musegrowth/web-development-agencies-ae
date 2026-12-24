import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { siteConfig } from "@/lib/data/site";
import { pageMetadata } from "@/lib/metadata";
import { getListicle, listiclePath, publishedListicleSlugs } from "@/lib/listicle";
import { ListiclePage } from "@/components/listicle/listicle-page";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return publishedListicleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const listicle = getListicle(slug);

  if (!listicle) return { title: "Category not found" };

  return pageMetadata({
    title: listicle.metaTitle,
    description: listicle.metaDescription,
    path: listiclePath(listicle),
    // A title that already names the brand skips the "| brand" suffix.
    absoluteTitle: listicle.metaTitle.includes(siteConfig.name),
  });
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const listicle = getListicle(slug);
  if (!listicle) notFound();

  return <ListiclePage listicle={listicle} />;
}
