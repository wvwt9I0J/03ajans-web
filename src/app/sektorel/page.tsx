import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SECTOR_ENTRIES } from "@/lib/seo-catalog";

export const metadata: Metadata = {
  title: "Sektörel Dijital Pazarlama ve Prodüksiyon Çözümleri",
  description:
    "Sağlık, e-ticaret, mermer ve ağır sanayi, termal turizm, inşaat, otomotiv, yazılım ve moda dahil 12 sektöre özel 03Ajans çözümleri.",
};

export default function SectorsHubPage() {
  return (
    <div className="pt-32 pb-24 bg-[#070709] text-[#f4f3ef]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-14">
        <div className="max-w-3xl space-y-4">
          <p className="font-mono text-xs text-[#cc1d1d]">03AJANS SEKTÖREL</p>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-[-0.03em]">
            12 sektöre özel prodüksiyon ve büyüme mimarisi
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SECTOR_ENTRIES.map((sector, idx) => (
            <Link
              key={sector.slug}
              href={`/sektorel/${sector.slug}`}
              className="group rounded-2xl border border-white/10 bg-[#0f0f13] p-8 flex flex-col justify-between gap-6 hover:border-white/25 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-xs text-[#9898a0] tabular-nums">
                  <span>{String(idx + 1).padStart(2, "0")}</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:text-[#cc1d1d] transition-colors" />
                </div>
                <h2 className="font-display text-2xl font-medium">{sector.title}</h2>
                <p className="text-sm text-[#a1a1aa] leading-relaxed">{sector.lead}</p>
              </div>
              <span className="font-mono text-xs text-[#d4d4d8]">Detayları İncele</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}