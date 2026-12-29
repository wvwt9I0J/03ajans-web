import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SeoLandingTemplate } from "@/components/SeoLandingTemplate";
import { getSectorBySlug, SECTOR_ENTRIES } from "@/lib/seo-catalog";

export function generateStaticParams() {
  return SECTOR_ENTRIES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getSectorBySlug(slug);
  if (!entry) return {};
  return {
    title: entry.metaTitle,
    description: entry.metaDescription,
  };
}

export default async function SectorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getSectorBySlug(slug);
  if (!entry) notFound();

  return (
    <SeoLandingTemplate
      entry={entry}
      parentHref="/sektorel"
      parentLabel="Sektörel Çözümler"
      siblings={SECTOR_ENTRIES}
    />
  );
}