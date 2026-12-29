"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const AboutPrismCanvas = dynamic(
  () => import("./AboutPrismCanvas").then((mod) => mod.AboutPrismCanvas),
  { ssr: false }
);

const STUDIO_PILLARS_BAR = [
  { numeral: "I", label: "Afyonkarahisar Merkez" },
  { numeral: "II", label: "Türkiye & Dünya Uzaktan Strateji" },
  { numeral: "III", label: "Lokasyonda 4K Saha Çekimi" },
  { numeral: "IV", label: "Tek Çatı Sanat Yönetimi" },
];

export function AboutHeroStage() {
  return (
    <section className="relative min-h-screen w-full bg-[#060608] text-[#f4f2ec] overflow-hidden flex flex-col justify-between pt-28 pb-10">
      {/* Real-time Three.js Faceted Obsidian Architectural Monolith */}
      <div className="pointer-events-none absolute inset-0 z-[2]">
        <AboutPrismCanvas />
      </div>

      {/* Monumental Hollow Studio Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 z-[1] overflow-hidden"
      >
        <p className="font-display font-extrabold text-[18vw] tracking-[-0.06em] leading-none text-stroke-light-subtle whitespace-nowrap text-center">
          ATÖLYE
        </p>
      </div>

      <div aria-hidden="true" className="md:hidden pointer-events-none absolute inset-0 z-[3] bg-[#060608]/42" />
      {/* Editorial Top Subtitle */}
      <div className="relative z-10 max-w-[1520px] w-full mx-auto px-6 sm:px-10 flex items-center justify-between">
        <span className="font-serif italic text-lg text-[#cc1d1d]">Monografi</span>
        <span className="text-[11px] tracking-[0.24em] uppercase text-[#a8a6a0]">
          03Ajans Kreatif Prodüksiyon Evi
        </span>
      </div>

      {/* Main Monumental Headline Left-Anchored Over Live 3D Prism */}
      <div className="relative z-10 max-w-[1520px] w-full mx-auto px-6 sm:px-10 my-auto py-12">
        <div className="max-w-3xl space-y-7">
          <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#d4d2cc]">
            <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
            <span>Hakkımızda</span>
          </p>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-[82px] font-bold tracking-[-0.038em] leading-[0.94]">
            Yaratıcılık,
            <br />
            <span className="font-serif italic font-normal tracking-[-0.01em] text-[1.12em]">
              sahadaki prodüksiyon
            </span>
            <br />
            ve stratejiyle birleşir.
          </h1>
          <p className="text-base sm:text-lg text-[#c8c6bf] max-w-xl leading-relaxed">
            Masabaşı şablonlarla değil; markanızın gerçek hikâyesini sahada kamerayla yakalayıp
            dijitalde zamansız bir kimliğe dönüştürerek çalışıyoruz.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-8">
            <Link
              href="/portfolyo"
              data-magnetic="0.22"
              data-cursor-label="Aç"
              className="inline-flex items-center gap-3 h-12 px-7 bg-[#f4f2ec] text-[#060608] text-xs tracking-[0.18em] uppercase font-semibold hover:bg-white transition-colors"
            >
              <span>Seçili İşleri Gör</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
            </Link>
            <Link
              href="/iletisim"
              data-magnetic="0.2"
              data-cursor-label="Başlat"
              className="editorial-link text-xs tracking-[0.18em] uppercase text-[#f4f2ec]"
            >
              <span>Stüdyo ile Tanışın</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom 4-Column Architectural Craft Strip */}
      <div className="relative z-10 max-w-[1520px] w-full mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-white/12 pt-6">
          {STUDIO_PILLARS_BAR.map((item) => (
            <div key={item.numeral} className="flex items-baseline gap-3">
              <span className="font-serif italic text-lg text-[#cc1d1d]">{item.numeral}.</span>
              <span className="text-xs tracking-[0.14em] uppercase text-[#c8c6bf]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}