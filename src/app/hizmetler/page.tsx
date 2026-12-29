import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_ENTRIES } from "@/lib/seo-catalog";

export const metadata: Metadata = {
  title: "Hizmetler — Prodüksiyon, Sosyal Medya ve Marka Kimliği",
  description:
    "03Ajans Afyon ve Türkiye geneli sosyal medya yönetimi, video prodüksiyon, grafik tasarım, kurumsal kimlik ve sektörel pazarlama hizmetleri.",
};

export default function ServicesHubPage() {
  return (
    <div className="pt-32 pb-24 bg-[#070709] text-[#f4f3ef]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-14">
        <div className="max-w-3xl space-y-4">
          <p className="font-mono text-xs text-[#cc1d1d]">03AJANS HİZMETLER</p>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-[-0.03em]">
            Markanızın tüm görsel ve dijital süreçleri tek çatı altında
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICE_ENTRIES.map((service, idx) => (
            <Link
              key={service.slug}
              href={`/hizmetler/${service.slug}`}
              className="group rounded-2xl border border-white/10 bg-[#0f0f13] p-8 flex flex-col justify-between gap-8 hover:border-white/25 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between font-mono text-xs text-[#9898a0]">
                  <span>0{idx + 1}</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:text-[#cc1d1d] transition-colors" />
                </div>
                <h2 className="font-display text-2xl font-medium">{service.title}</h2>
                <p className="text-sm text-[#a1a1aa] leading-relaxed">{service.lead}</p>
              </div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/8">
                {service.deliverables.slice(0, 2).map((d) => (
                  <span key={d} className="text-xs text-[#d4d4d8] px-2.5 py-1 rounded bg-white/[0.04]">
                    {d}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}