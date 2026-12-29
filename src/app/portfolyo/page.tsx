import type { Metadata } from "next";
import Image from "next/image";
import { PortfolioExperience } from "@/components/portfolio/PortfolioExperience";
import { listPortfolioTopics } from "@/lib/repository";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portfolyo — Video Prodüksiyon & Marka Çalışmaları",
  description:
    "03Ajans tarafından üretilen dikey Reels videoları, tanıtım filmleri, kurumsal kimlik ve sosyal medya tasarım projeleri.",
};

export default async function PortfolioPage() {
  const topics = await listPortfolioTopics({ includeUnpublished: false });

  const totalVideos = topics.reduce(
    (sum, t) => sum + t.media.filter((m) => m.mediaType === "video").length,
    0
  );
  const totalImages = topics.reduce(
    (sum, t) => sum + t.media.filter((m) => m.mediaType === "image").length,
    0
  );

  // Curated live DB covers for subtle museum filmstrip backdrop behind exhibition headline
  const heroPlates = topics
    .filter((t) => Boolean(t.coverUrl))
    .slice(0, 5)
    .map((t) => ({ id: t.id, title: t.title, src: t.coverUrl! }));

  return (
    <div className="bg-[#060608] text-[#f4f2ec]">
      {/* Bespoke Museum Exhibition Header (Zero murky video text clash — pure architectural typography + live DB filmstrip) */}
      <section
        data-parallax-section
        className="relative min-h-[72vh] flex flex-col justify-end overflow-hidden pt-32 pb-16 sm:pb-20"
      >
        {/* Subtle Editorial Monochrome-Tinted Filmstrip Backdrop of Real Client Work */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid grid-cols-3 sm:grid-cols-5 gap-3 px-3 opacity-[0.22]"
        >
          {heroPlates.map((plate, i) => (
            <div
              key={plate.id}
              data-parallax-y={i % 2 === 0 ? -36 : 36}
              className="relative w-full h-[115%] -top-[7%] overflow-hidden grayscale contrast-125"
            >
              <Image
                src={plate.src}
                alt=""
                fill
                priority={i < 3}
                sizes="22vw"
                className="object-cover object-top"
              />
            </div>
          ))}
        </div>

        {/* Sculptural Obsidian Vignette */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/72 to-[#060608]/78" />

        {/* Monumental Hollow Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute right-[-2vw] top-20 overflow-hidden"
        >
          <span className="font-display font-extrabold text-[19vw] tracking-[-0.06em] leading-none text-stroke-light-subtle whitespace-nowrap">
            ARŞİV
          </span>
        </div>

        <div className="relative z-10 max-w-[1520px] w-full mx-auto px-6 sm:px-10 flex flex-col lg:flex-row lg:items-end justify-between gap-12">
          <div className="space-y-5">
            <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#d4d2cc]">
              <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
              <span>03Ajans Sergi &amp; Prodüksiyon Arşivi</span>
            </p>
            <h1 className="font-display text-5xl sm:text-7xl lg:text-[88px] font-bold tracking-[-0.038em] leading-[0.93]">
              SEÇİLİ{" "}
              <span className="font-serif italic font-normal tracking-[-0.01em] text-[1.12em]">
                markalar
              </span>
              <br />
              <span className="text-stroke-light">VE</span> PRODÜKSİYONLAR
              <span className="text-[#cc1d1d]">.</span>
            </h1>
          </div>

          <div className="flex items-end gap-10 pb-1">
            <div>
              <p className="font-serif italic text-4xl sm:text-5xl text-[#f4f2ec] leading-none">
                {topics.length}
              </p>
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#a8a6a0] mt-2">Marka</p>
            </div>
            <div className="h-10 w-px bg-white/14" />
            <div>
              <p className="font-serif italic text-4xl sm:text-5xl text-[#cc1d1d] leading-none">
                {totalVideos}
              </p>
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#a8a6a0] mt-2">Film</p>
            </div>
            <div className="h-10 w-px bg-white/14" />
            <div>
              <p className="font-serif italic text-4xl sm:text-5xl text-[#f4f2ec] leading-none">
                {totalImages}
              </p>
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#a8a6a0] mt-2">Tasarım</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-28">
        <div className="max-w-[1520px] mx-auto px-6 sm:px-10">
          <PortfolioExperience topics={topics} />
        </div>
      </section>
    </div>
  );
}