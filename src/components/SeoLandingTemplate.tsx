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
      <section className="relative min-h-[58vh] flex items-end overflow-hidden border-b border-white/10">
        {video ? (
          <video
            src={video.url}
            poster={video.posterPath}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover opacity-38"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/65 to-[#060608]/40" />

        <div className="relative z-10 max-w-[1520px] w-full mx-auto px-6 sm:px-10 pt-36 pb-16 space-y-5">
          <Link
            href={parentHref}
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase text-[#a8a6a0] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{parentLabel}</span>
          </Link>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.035em] leading-[0.98] max-w-4xl">
            {entry.headline}
          </h1>
          <p className="font-serif italic text-xl sm:text-2xl text-[#d4d2cc] max-w-2xl leading-relaxed">
            {entry.lead}
          </p>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="max-w-[1520px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-7 space-y-14">
            <div className="space-y-6">
              <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#a8a6a0]">
                <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
                <span>Yaklaşımımız</span>
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em]">
                {entry.title}
              </h2>
              <ul className="border-t border-white/12 divide-y divide-white/12">
                {entry.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-4 py-5 text-[15px] text-[#e4e2dc]">
                    <Check className="w-4 h-4 text-[#cc1d1d] shrink-0 mt-1" strokeWidth={2} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5">
              <p className="text-[11px] tracking-[0.24em] uppercase text-[#a8a6a0]">
                Teslim Kapsamı
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-white/12">
                {entry.deliverables.map((d, i) => (
                  <div
                    key={d}
                    className="p-5 border-r border-b border-white/12 text-sm text-[#d4d2cc] flex items-baseline gap-3"
                  >
                    <span className="font-serif italic text-base text-[#cc1d1d]">
                      0{i + 1}.
                    </span>
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/portfolyo"
                data-magnetic="0.2"
                data-cursor-label="Aç"
                className="editorial-link text-xs tracking-[0.18em] uppercase text-[#f4f2ec]"
              >
                <span>İlgili Portfolyo İşlerini Gör</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 lg:pl-10 lg:border-l border-white/10 space-y-6">
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em]">
              {entry.shortTitle} için{" "}
              <span className="font-serif italic font-normal text-[1.1em]">teklif alın</span>
            </h3>
            <ContactForm compact />
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-white/10 bg-[#0b0b0e]">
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
                  className="group p-5 border-r border-b border-white/12 hover:bg-white/[0.04] transition-colors flex items-center justify-between gap-2 text-sm text-[#d4d2cc] hover:text-white"
                >
                  <span className="truncate font-medium">{s.shortTitle}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-[#8a8882] group-hover:text-[#cc1d1d]" />
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}