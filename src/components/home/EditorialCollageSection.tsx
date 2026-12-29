"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { PortfolioTopic } from "@/lib/types";

interface CollagePlate {
  slug: string;
  title: string;
  sector: string;
  src: string;
  numeral: string;
  aspect: string;
  colClass: string;
  parallaxY: number;
}

const FALLBACK_PLATES = [
  {
    slug: "mia-hill-hotel",
    title: "Mia Hill Hotel",
    sector: "Turizm & Otelcilik",
    src: "/media/images/miahillbodrum-1774604643-3861986117013044959-67097597573.webp",
  },
  {
    slug: "demak-havacilik",
    title: "Demak Havacılık",
    sector: "Havacılık & Yüksek Mühendislik",
    src: "/media/images/demakhavacilik-1775228578-3867220057139883801-53722262488.webp",
  },
  {
    slug: "the-la-perla",
    title: "The La Perla",
    sector: "Gastronomi & Yaşam",
    src: "/media/images/thelaperla-1771487681-3835839148234439031-58233597904.webp",
  },
  {
    slug: "bozbay-dokum",
    title: "Bozbay Döküm",
    sector: "Ağır Sanayi & Üretim",
    src: "/media/images/bozbaydokum-1772618980-3845329169878436682-35824473499.webp",
  },
  {
    slug: "tredium",
    title: "Tredium",
    sector: "Enerji & Teknoloji",
    src: "/media/images/trediumbatarya-1773326880-3851267466437966746-529761812131.webp",
  },
  {
    slug: "anka-aluminyum",
    title: "Anka Alüminyum",
    sector: "Mimari Sistemler",
    src: "/media/images/ankaaluminyum-1775658814-3870829145740467414-7353292345.webp",
  },
];

const LAYOUT_SLOTS = [
  {
    numeral: "I",
    aspect: "aspect-[4/5]",
    colClass: "md:col-span-5 lg:col-span-4 lg:mt-0",
    parallaxY: -44,
  },
  {
    numeral: "II",
    aspect: "aspect-square",
    colClass: "md:col-span-6 md:col-start-7 lg:col-span-4 lg:col-start-6 lg:mt-24",
    parallaxY: 52,
  },
  {
    numeral: "III",
    aspect: "aspect-[4/5]",
    colClass: "md:col-span-5 lg:col-span-3 lg:col-start-10 lg:mt-4",
    parallaxY: -36,
  },
  {
    numeral: "IV",
    aspect: "aspect-[4/5]",
    colClass: "md:col-span-5 md:col-start-2 lg:col-span-3 lg:col-start-2 lg:-mt-16",
    parallaxY: 44,
  },
  {
    numeral: "V",
    aspect: "aspect-square",
    colClass: "md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-6 lg:mt-10",
    parallaxY: -30,
  },
  {
    numeral: "VI",
    aspect: "aspect-[4/5]",
    colClass: "md:col-span-6 lg:col-span-3 lg:col-start-10 lg:-mt-10",
    parallaxY: 38,
  },
];

export function EditorialCollageSection({ topics }: { topics: PortfolioTopic[] }) {
  // Match live DB topics cleanly with high-resolution imagery, falling back safely if edited
  const plates: CollagePlate[] = LAYOUT_SLOTS.map((slot, index) => {
    const fallback = FALLBACK_PLATES[index];
    const matched =
      topics.find((t) => t.slug === fallback.slug) ??
      topics.find((t) => t.coverUrl && !t.coverUrl.includes("posters")) ??
      null;

    return {
      slug: matched?.slug ?? fallback.slug,
      title: matched?.title ?? fallback.title,
      sector: matched?.sector ?? fallback.sector,
      src: matched?.coverUrl ?? fallback.src,
      ...slot,
    };
  });

  return (
    <section
      data-parallax-section
      className="relative bg-[#f2efe8] text-[#09090b] py-28 sm:py-40 overflow-hidden"
    >
      {/* Monumental quiet watermark anchored in the warm paper plane */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-10 right-[-4vw] font-display font-extrabold text-[34vw] leading-none tracking-[-0.07em] text-black/[0.032]"
      >
        03
      </div>

      <div className="relative z-10 max-w-[1520px] mx-auto px-6 sm:px-10">
        {/* Billboard Editorial Header (VANTA / NULLFORM scale contrast) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-16 sm:pb-24 border-b border-black/12">
          <div className="lg:col-span-8 space-y-5" data-reveal-up>
            <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#4b4945]">
              <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
              <span>Kreatif Sanat Yönetimi &amp; Saha Belgeseli</span>
            </p>
            <h2 className="font-display text-5xl sm:text-7xl lg:text-[92px] font-bold tracking-[-0.04em] leading-[0.92]">
              SAHADA{" "}
              <span className="font-serif italic font-normal text-[#cc1d1d] tracking-[-0.01em]">
                üretim.
              </span>
              <br />
              <span className="text-stroke-dark">EKRANDA</span>{" "}
              <span className="font-serif italic font-normal tracking-[-0.01em]">iz.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 space-y-6 lg:pb-2" data-reveal-up data-reveal-delay="0.1">
            <p className="text-base text-[#363532] leading-relaxed">
              Kalıp şablonlarla değil; markanızın gerçek mekânından, ışığından ve karakterinden
              beslenen canlı görsel dünyalar kuruyoruz.
            </p>
            <Link
              href="/portfolyo"
              data-magnetic="0.2"
              data-cursor-label="Keşfet"
              className="editorial-link text-xs tracking-[0.18em] uppercase font-semibold text-[#09090b]"
            >
              <span>Tüm Arşivi İncele</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
            </Link>
          </div>
        </div>

        {/* Asymmetrical Multi-Depth Documentary Collage (ZERO frames, native aspect ratios) */}
        <div className="pt-16 sm:pt-24 grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-x-8 items-start">
          {plates.map((plate) => (
            <div
              key={plate.slug + plate.numeral}
              data-parallax-y={plate.parallaxY}
              className={`${plate.colClass} will-change-transform`}
            >
              <Link
                href={`/portfolyo#${plate.slug}`}
                data-cursor-label="İncele"
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#cc1d1d]"
              >
                <figure
                  data-image-curtain
                  className={`relative w-full ${plate.aspect} overflow-hidden bg-[#e4dfd3]`}
                >
                  <Image
                    src={plate.src}
                    alt={plate.title}
                    fill
                    quality={94}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 42vw, 34vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </figure>

                <figcaption className="pt-4 flex items-baseline justify-between gap-4 border-b border-black/12 pb-3">
                  <div className="flex items-baseline gap-3.5 min-w-0">
                    <span className="font-serif italic text-lg text-[#cc1d1d] shrink-0">
                      {plate.numeral}.
                    </span>
                    <span className="font-display text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[#09090b] truncate">
                      {plate.title}
                    </span>
                  </div>
                  <span className="font-serif italic text-sm text-[#4b4945] shrink-0 hidden sm:inline">
                    {plate.sector}
                  </span>
                </figcaption>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}