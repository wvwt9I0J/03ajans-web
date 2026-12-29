import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { ContactForm } from "./ContactForm";
import { getVideoMeta } from "@/lib/media-urls";
import type { SeoPageEntry } from "@/lib/seo-catalog";

export function SeoLandingTemplate({
  entry,
  parentHref,
  parentLabel,
  siblings,
}: {
  entry: SeoPageEntry;
  parentHref: string;
  parentLabel: string;
  siblings: SeoPageEntry[];
}) {
  const video = getVideoMeta(entry.heroMediaId);

  return (
    <div className="bg-[#060608] text-[#f4f2ec]">
      {/* Monumental Editorial Cinema Opener */}
      <section className="relative min-h-[68vh] flex items-end overflow-hidden border-b border-white/10">
        {video ? (
          <video
            src={video.url}
            poster={video.posterPath}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover opacity-26"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/72 to-[#060608]/55" />

        <div className="relative z-10 max-w-[1520px] w-full mx-auto px-6 sm:px-10 pt-36 pb-16 sm:pb-20 space-y-6">
          <Link
            href={parentHref}
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase text-[#a8a6a0] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{parentLabel}</span>
          </Link>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-[78px] font-bold tracking-[-0.036em] leading-[0.95] max-w-5xl">
            {entry.headline}
          </h1>
          <p className="font-serif italic text-xl sm:text-2xl text-[#d4d2cc] max-w-2xl leading-relaxed">
            {entry.lead}
          </p>
        </div>
      </section>

      {/* Warm Museum Bone-Paper Approach & Deliverables Spread */}
      <section className="py-24 sm:py-32 bg-[#f2efe8] text-[#09090b]">
        <div className="max-w-[1520px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-6 space-y-6">
            <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#4b4945]">
              <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
              <span>Yaklaşımımız</span>
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.02]">
              {entry.title}
            </h2>
            <ul className="border-t border-black/14 divide-y divide-black/14 pt-2">
              {entry.highlights.map((h) => (
                <li key={h} className="flex items-start gap-4 py-5 text-[15px] text-[#272624]">
                  <Check className="w-4 h-4 text-[#cc1d1d] shrink-0 mt-1" strokeWidth={2} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-6 lg:pl-8">
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#4b4945]">Teslim Kapsamı</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-black/14">
              {entry.deliverables.map((d, i) => (
                <div
                  key={d}
                  className="p-6 border-r border-b border-black/14 text-sm sm:text-[15px] text-[#1b1a18] flex flex-col justify-between min-h-[132px]"
                >
                  <span className="font-serif italic text-xl text-[#cc1d1d]">0{i + 1}.</span>
                  <span className="font-medium mt-4">{d}</span>
                </div>
              ))}
            </div>
            <div className="pt-4">
              <Link
                href="/portfolyo"
                data-magnetic="0.2"
                data-cursor-label="Aç"
                className="editorial-link text-xs tracking-[0.18em] uppercase font-semibold text-[#09090b]"
              >
                <span>İlgili Portfolyo İşlerini Gör</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Obsidian Direct Brief Section */}
      <section className="py-24 sm:py-32 bg-[#060608]">
        <div className="max-w-[1520px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#a8a6a0]">
              <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
              <span>Proje Başlat</span>
            </p>
            <h3 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.02]">
              {entry.shortTitle} için{" "}
              <span className="font-serif italic font-normal text-[1.1em]">teklif alın</span>
            </h3>
            <p className="text-sm text-[#a8a6a0] leading-relaxed">
              Hedeflerinizi paylaşın, markanıza özel saha çekimi ve dijital yol haritasını
              hazırlayalım.
            </p>
          </div>
          <div className="lg:col-span-7 lg:pl-10 lg:border-l border-white/10">
            <ContactForm compact />
          </div>
        </div>
      </section>

      {/* Sibling Index */}
      <section className="py-20 border-t border-white/10 bg-[#060608]">
        <div className="max-w-[1520px] mx-auto px-6 sm:px-10 space-y-8">
          <p className="text-[11px] tracking-[0.24em] uppercase text-[#8a8882]">Diğer Alanlar</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/12">
            {siblings
              .filter((s) => s.slug !== entry.slug)
              .slice(0, 8)
              .map((s) => (
                <Link
                  key={s.slug}
                  href={`${parentHref}/${s.slug}`}
                  className="group p-6 border-r border-b border-white/12 hover:bg-[#f2efe8] hover:text-[#09090b] transition-colors flex items-center justify-between gap-2 text-sm text-[#d4d2cc]"
                >
                  <span className="truncate font-medium">{s.shortTitle}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-[#cc1d1d]" />
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}