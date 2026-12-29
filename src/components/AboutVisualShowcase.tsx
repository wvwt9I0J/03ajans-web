"use client";

import Image from "next/image";

const STUDIO_ITEMS = [
  {
    numeral: "I.",
    title: "Sahada Gerçek Prodüksiyon",
    body: "Stüdyo masasına sıkışmadan ekibimizle lokasyonunuza geliyor; ışık, ses, kamera ve renk yönetimini yerinde kurguluyoruz.",
    src: "/media/images/ajans-01.webp",
    alt: "03Ajans hedef odaklı strateji ve prodüksiyon",
  },
  {
    numeral: "II.",
    title: "Uzaktan Kesintisiz Operasyon",
    body: "Tasarım, sosyal medya yönetimi ve dijital strateji süreçlerini Türkiye’nin her şehri ve yurt dışındaki markalar için çevik biçimde yürütüyoruz.",
    src: "/media/images/ajans-02.webp",
    alt: "03Ajans Kreatif Stüdyo marka kimliği",
  },
  {
    numeral: "III.",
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
    <section className="bg-[#060608] text-[#f4f2ec] pt-28 sm:pt-36">
      <div className="w-full max-w-[1680px] mx-auto px-6 sm:px-10">
        <div
          data-reveal-group
          className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-7 items-start"
        >
          {STUDIO_ITEMS.map((item) => (
            <article key={item.numeral} data-reveal-item className="group flex flex-col">
              {/* Aligned frameless editorial text directly above its visual */}
              <div className="pb-9 md:min-h-[212px] flex flex-col justify-between space-y-4 border-t border-white/14 pt-7">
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

              {/* Exact native 4:5 (1080x1350) frameless visual aligned 1:1 with column above */}
              <div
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
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}