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
    <div className="pt-36 pb-28 bg-[#060608] text-[#f4f2ec]">
      <div className="max-w-[1520px] mx-auto px-6 sm:px-10 space-y-16">
        <div className="max-w-4xl space-y-5">
          <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#a8a6a0]">
            <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
            <span>03Ajans Sektörel</span>
          </p>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-[74px] font-bold tracking-[-0.035em] leading-[0.98]">
            On iki sektöre özel{" "}
            <span className="font-serif italic font-normal text-[1.1em]">prodüksiyon ve marka</span>{" "}
            mimarisi.
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/12">
          {SECTOR_ENTRIES.map((sector, idx) => (
            <Link
              key={sector.slug}
              href={`/sektorel/${sector.slug}`}
              data-cursor-label="Keşfet"
              className="group p-9 border-r border-b border-white/12 hover:bg-[#f2efe8] hover:text-[#09090b] transition-colors duration-300 flex flex-col justify-between gap-8 min-h-[260px]"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-serif italic text-2xl text-[#cc1d1d]">
                    {String(idx + 1).padStart(2, "0")}.
                  </span>
                  <ArrowUpRight className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity" />
                </div>
                <h2 className="font-display text-2xl font-bold tracking-[-0.02em]">
                  {sector.title}
                </h2>
                <p className="text-sm opacity-75 leading-relaxed">{sector.lead}</p>
              </div>
              <span className="text-[11px] tracking-[0.18em] uppercase opacity-70">
                Detayları İncele
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}