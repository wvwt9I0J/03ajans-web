import type { MetadataRoute } from "next";
import { SECTOR_ENTRIES, SERVICE_ENTRIES } from "@/lib/seo-catalog";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.03ajans.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${SITE_URL}/hakkimizda`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/portfolyo`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${SITE_URL}/iletisim`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/gizlilik-politikasi`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/hizmetler`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    ...SERVICE_ENTRIES.map((s) => ({
      url: `${SITE_URL}/hizmetler/${s.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.88,
    })),
    { url: `${SITE_URL}/sektorel`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    ...SECTOR_ENTRIES.map((s) => ({
      url: `${SITE_URL}/sektorel/${s.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
  ];
}