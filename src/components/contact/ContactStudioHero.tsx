"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowDownRight } from "lucide-react";

const ContactOrbCanvas = dynamic(
  () => import("./ContactOrbCanvas").then((mod) => mod.ContactOrbCanvas),
  { ssr: false }
);

export function ContactStudioHero() {
  const [studioTime, setStudioTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("tr-TR", {
          timeZone: "Europe/Istanbul",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date());
        setStudioTime(formatted);
      } catch {
        setStudioTime("");
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="relative min-h-screen w-full bg-[#060608] text-[#f4f2ec] overflow-hidden flex flex-col justify-between pt-28 pb-12">
      {/* Real-Time Three.js 3D Architectural Armillary Sphere */}
      <div className="pointer-events-none absolute inset-0 z-[2]">
        <ContactOrbCanvas />
      </div>

      {/* Monumental Hollow Studio Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 z-[1] overflow-hidden"
      >
        <p className="font-display font-extrabold text-[17vw] tracking-[-0.06em] leading-none text-stroke-light-subtle whitespace-nowrap text-center">
          İLETİŞİM
        </p>
      </div>

      <div aria-hidden="true" className="md:hidden pointer-events-none absolute inset-0 z-[3] bg-[#060608]/40" />
      {/* Top Editorial Status Bar */}
      <div className="relative z-10 max-w-[1520px] w-full mx-auto px-6 sm:px-10 flex items-center justify-between">
        <span className="font-serif italic text-lg text-[#cc1d1d]">Proje Masası</span>
        <span className="font-serif italic text-base sm:text-lg text-[#d4d2cc]">
          Afyonkarahisar {studioTime ? `· ${studioTime}` : ""} · Dünya Geneli
        </span>
      </div>

      {/* Left-Anchored Monumental Headline */}
      <div className="relative z-10 max-w-[1520px] w-full mx-auto px-6 sm:px-10 my-auto py-14">
        <div className="max-w-3xl space-y-6">
          <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#d4d2cc]">
            <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
            <span>Bize Ulaşın</span>
          </p>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-[84px] font-bold tracking-[-0.038em] leading-[0.94]">
            BİRLİKTE{" "}
            <span className="font-serif italic font-normal tracking-[-0.01em] text-[1.12em]">
              sıra dışı
            </span>
            <br />
            İŞLERE İMZA ATALIM<span className="text-[#cc1d1d]">.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#c8c6bf] max-w-xl leading-relaxed">
            Yeni bir marka kimliği, 4K saha prodüksiyonu veya sürekli sosyal medya yönetimi için
            hikâyenizi dinlemeye hazırız.
          </p>
        </div>
      </div>

      {/* Bottom Hairline Quick Jump */}
      <div className="relative z-10 max-w-[1520px] w-full mx-auto px-6 sm:px-10">
        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-white/12 pt-6">
          <a
            href="#proje-formu"
            className="editorial-link text-xs tracking-[0.18em] uppercase text-[#f4f2ec]"
          >
            <span>Proje Özeti Gönder</span>
            <ArrowDownRight className="w-4 h-4" />
          </a>
          <span className="text-xs tracking-[0.16em] uppercase text-[#8a8882]">
            Ortalama dönüş · Aynı iş günü
          </span>
        </div>
      </div>
    </section>
  );
}