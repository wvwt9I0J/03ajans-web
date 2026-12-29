"use client";

import Image from "next/image";

const STUDIO_ITEMS = [
  {
    code: "01",
    title: "Sahada Gerçek Prodüksiyon",
    body: "Stüdyo masasına sıkışmadan ekibimizle lokasyonunuza geliyor; ışık, ses, kamera ve renk yönetimini yerinde kurguluyoruz.",
    src: "/media/images/ajans-01.webp",
    alt: "03Ajans hedef odaklı strateji ve prodüksiyon",
  },
  {
    code: "02",
    title: "Uzaktan Kesintisiz Operasyon",
    body: "Tasarım, sosyal medya yönetimi ve dijital strateji süreçlerini Türkiye’nin her şehri ve yurt dışındaki markalar için çevik biçimde yürütüyoruz.",
    src: "/media/images/ajans-02.webp",
    alt: "03Ajans Kreatif Stüdyo marka kimliği",
  },
  {
    code: "03",
    title: "Tek Çatı Marka Bütünlüğü",
    body: "Logodan basılı kataloğa, 4K tanıtım filminden web arayüzüne kadar tüm temas noktaları aynı sanat yönetimi disipliniyle üretilir.",
    src: "/media/images/ajans-03.webp",
    alt: "03Ajans zirve marka konumlandırması",
  },
];

/**
 * Column-aligned 3-pillar editorial row + 3 frameless native 4:5 (1080x1350) full-width visuals.
 * Zero borders, zero rounded card frames, zero upscaling blur or poster cropping.
 */
export function AboutVisualShowcase() {
  return (
    <section className="bg-[#070709] text-[#f4f3ef] pt-24 sm:pt-32">
      <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 items-start">
          {STUDIO_ITEMS.map((item) => (
            <article key={item.code} className="group flex flex-col">
              {/* Aligned frameless editorial text directly above its visual */}
              <div className="pb-8 md:min-h-[196px] flex flex-col justify-between space-y-3 border-t border-white/12 pt-6">
                <div className="space-y-3">
                  <span className="font-mono text-xs text-[#cc1d1d] tracking-[0.16em] tabular-nums">
                    {item.code}
                  </span>
                  <h3 className="font-display text-2xl lg:text-[28px] font-medium tracking-[-0.02em] leading-snug text-[#f4f3ef]">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm lg:text-[15px] text-[#a1a1aa] leading-relaxed">
                  {item.body}
                </p>
              </div>

              {/* Exact native 4:5 (1080x1350) frameless visual aligned 1:1 with column above */}
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#0a0a0d]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  quality={95}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}