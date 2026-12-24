import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { pageMetadata } from "@/lib/metadata";
import { cityPages, getCityListicle, listiclePath } from "@/lib/listicle";
import { ListiclePage } from "@/components/listicle/listicle-page";

type PageProps = { params: Promise<{ slug: string; city: string }> };

/** Only the cities in src/lib/data/cities.ts exist. Anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return cityPages().map(({ slug, city }) => ({ slug, city: city.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, city } = await params;
  const listicle = getCityListicle(slug, city);
  if (!listicle) return { title: "City not found" };

  return pageMetadata({
    title: listicle.metaTitle,
    description: listicle.metaDescription,
    path: listiclePath(listicle),
  });
}

export default async function CityPage({ params }: PageProps) {
  const { slug, city } = await params;
  const listicle = getCityListicle(slug, city);
  if (!listicle) notFound();

  return <ListiclePage listicle={listicle} />;
}
