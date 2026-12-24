import { sitemapEntries } from "@/lib/sitemap";

/*
 * /sitemap.xml is served from here rather than an app/sitemap.ts metadata
 * file, because that file would claim the /sitemap path and clash with the
 * HTML sitemap page at app/sitemap/page.tsx.
 */
export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET(): Response {
  const urls = sitemapEntries()
    .map(({ url, lastModified }) =>
      [
        "<url>",
        `<loc>${escapeXml(url)}</loc>`,
        lastModified ? `<lastmod>${lastModified.toISOString()}</lastmod>` : "",
        "</url>",
      ]
        .filter(Boolean)
        .join("\n"),
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
