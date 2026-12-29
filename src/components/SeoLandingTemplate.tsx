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
    <div className="pt-20 bg-[#070709] text-[#f4f3ef]">
      <section className="relative min-h-[52vh] flex items-end overflow-hidden border-b border-white/10">
        {video ? (
          <video
            src={video.url}
            poster={video.posterPath}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/65 to-[#070709]/40" />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 py-16 space-y-5">
          <Link
            href={parentHref}
            className="inline-flex items-center gap-2 font-mono text-xs text-[#a1a1aa] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{parentLabel}</span>
          </Link>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-[-0.03em] max-w-4xl">
            {entry.headline}
          </h1>
          <p className="text-base sm:text-lg text-[#d4d4d8] max-w-2xl leading-relaxed">
            {entry.lead}
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-4">
              <p className="font-mono text-xs text-[#cc1d1d]">YAKLAŞIMIMIZ</p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold">{entry.title}</h2>
              <ul className="space-y-3 pt-2">
                {entry.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-3 p-4 rounded-xl border border-white/10 bg-[#0f0f13] text-sm text-[#e4e4e7]"
                  >
                    <Check className="w-4 h-4 text-[#cc1d1d] shrink-0 mt-0.5" strokeWidth={2} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <p className="font-mono text-xs text-[#a1a1aa]">TESLİM KAPSAMI</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {entry.deliverables.map((d) => (
                  <div
                    key={d}
                    className="p-4 rounded-xl border border-white/10 bg-[#0b0b0e] text-sm text-[#d4d4d8]"
                  >
                    {d}
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="/portfolyo"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[#f4f3ef] text-[#070709] text-sm font-medium hover:bg-white transition-colors"
              >
                <span>İlgili Portfolyo İşlerini Gör</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-white/12 bg-[#0b0b0e] p-6 sm:p-8 space-y-5">
            <h3 className="font-display text-2xl font-medium">
              {entry.shortTitle} için teklif alın
            </h3>
            <ContactForm compact />
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-white/10 bg-[#0b0b0e]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-6">
          <p className="font-mono text-xs text-[#9898a0]">DİĞER ALANLAR</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {siblings
              .filter((s) => s.slug !== entry.slug)
              .slice(0, 8)
              .map((s) => (
                <Link
                  key={s.slug}
                  href={`${parentHref}/${s.slug}`}
                  className="p-4 rounded-xl border border-white/10 bg-[#0f0f13] hover:border-white/30 transition-colors flex items-center justify-between gap-2 text-sm text-[#d4d4d8] hover:text-white"
                >
                  <span className="truncate">{s.shortTitle}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-[#6c6c75]" />
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}