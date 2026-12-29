import { SECTOR_ENTRIES } from "@/lib/seo-catalog";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.03ajans.com";

export async function GET() {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = [
    `<url><loc>${SITE_URL}/</loc><lastmod>${lastmod}</lastmod><changefreq>daily</changefreq><priority>1.0</priority></url>`,
    `<url><loc>${SITE_URL}/hakkimizda</loc><lastmod>${lastmod}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>`,
    `<url><loc>${SITE_URL}/portfolyo</loc><lastmod>${lastmod}</lastmod><changefreq>weekly</changefreq><priority>0.9</priority></url>`,
    `<url><loc>${SITE_URL}/iletisim</loc><lastmod>${lastmod}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>`,
    `<url><loc>${SITE_URL}/sektorel</loc><lastmod>${lastmod}</lastmod><changefreq>weekly</changefreq><priority>0.95</priority></url>`,
    ...SECTOR_ENTRIES.map(
      (s) =>
        `<url><loc>${SITE_URL}/sektorel/${s.slug}</loc><lastmod>${lastmod}</lastmod><changefreq>weekly</changefreq><priority>0.9</priority></url>`
    ),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`;
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}