"use client";

import { useState } from "react";
import Image from "next/image";

const STUDIO_ITEMS = [
  {
    numeral: "I.",
    title: "Sahada Gerçek Prodüksiyon",
    body: "Stüdyo masasına sıkışmadan ekibimizle lokasyonunuza geliyor; ışık, ses, kamera ve renk yönetimini yerinde kurguluyoruz.",
    src: "/media/images/ajans-01.webp",
    alt: "03Ajans hedef odaklı strateji ve prodüksiyon",
    plateCaption: "Keskin Hedef · Sanat Yönetimi",
  },
  {
    numeral: "II.",
    title: "Uzaktan Kesintisiz Operasyon",
    body: "Tasarım, sosyal medya yönetimi ve dijital strateji süreçlerini Türkiye’nin her şehri ve yurt dışındaki markalar için çevik biçimde yürütüyoruz.",
    src: "/media/images/ajans-02.webp",
    alt: "03Ajans Kreatif Stüdyo marka kimliği",
    plateCaption: "03Ajans · Marka Mimarisi",
  },
  {
    numeral: "III.",
    title: "Tek Çatı Marka Bütünlüğü",
    body: "Logodan basılı kataloğa, 4K tanıtım filminden web arayüzüne kadar tüm temas noktaları aynı sanat yönetimi disipliniyle üretilir.",
    src: "/media/images/ajans-03.webp",
    alt: "03Ajans zirve marka konumlandırması",
    plateCaption: "Zirve Konumlandırma · Kimlik",
  },
];

/**
 * Museum Spotlight Studio Triptych.
 * Preserves column-aligned 3 pillars directly above 3 exact native 4:5 (1080x1350) frameless
 * brand artworks; hovering spotlights the inspected artwork while gently dimming siblings.
 */
export function AboutVisualShowcase() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section className="bg-[#060608] text-[#f4f2ec] pt-28 sm:pt-36">
      <div className="w-full max-w-[1680px] mx-auto px-6 sm:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4" data-reveal-up>
            <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#a8a6a0]">
              <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
              <span>Üç Temel İlke</span>
            </p>
            <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.03em] leading-[0.98]">
              Stüdyo{" "}
              <span className="font-serif italic font-normal text-[1.12em]">triptiği</span>
            </h2>
          </div>
          <p className="font-serif italic text-lg text-[#a8a6a0] max-w-md">
            Her kare aynı sanat disiplininin ve tek çatı marka bütünlüğünün parçasıdır.
          </p>
        </div>

        <div
          data-reveal-group
          className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-7 items-start"
        >
          {STUDIO_ITEMS.map((item, idx) => {
            const dimmed = hoveredIdx !== null && hoveredIdx !== idx;
            return (
              <article
                key={item.numeral}
                data-reveal-item
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                data-cursor-label="İncele"
                className={`group flex flex-col transition-opacity duration-500 ${
                  dimmed ? "opacity-40" : "opacity-100"
                }`}
              >
                {/* Aligned frameless editorial text directly above its artwork */}
                <div className="pb-9 md:min-h-[214px] flex flex-col justify-between space-y-4 border-t border-white/14 pt-7">
                  <div className="space-y-3">
                    <span className="font-serif italic text-2xl text-[#cc1d1d] block">
                      {item.numeral}
                    </span>
                    <h3 className="font-display text-2xl lg:text-[30px] font-semibold tracking-[-0.025em] leading-[1.12] text-[#f4f2ec]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm lg:text-[15px] text-[#a8a6a0] leading-relaxed">
                    {item.body}
                  </p>
                </div>

                {/* Exact native 4:5 (1080x1350) frameless artwork aligned 1:1 with column above */}
                <figure
                  data-image-curtain
                  className="relative w-full aspect-[4/5] overflow-hidden bg-[#0c0c10]"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    quality={95}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <figcaption className="absolute bottom-5 left-5 right-5 font-serif italic text-base text-[#f4f2ec] translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    {item.plateCaption}
                  </figcaption>
                </figure>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}