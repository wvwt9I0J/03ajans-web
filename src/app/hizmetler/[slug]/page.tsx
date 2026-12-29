import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SeoLandingTemplate } from "@/components/SeoLandingTemplate";
import { getServiceBySlug, SERVICE_ENTRIES } from "@/lib/seo-catalog";

export function generateStaticParams() {
  return SERVICE_ENTRIES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getServiceBySlug(slug);
  if (!entry) return {};
  return {
    title: entry.metaTitle,
    description: entry.metaDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getServiceBySlug(slug);
  if (!entry) notFound();

  return (
    <SeoLandingTemplate
      entry={entry}
      parentHref="/hizmetler"
      parentLabel="Tüm Hizmetler"
      siblings={SERVICE_ENTRIES}
    />
  );
}