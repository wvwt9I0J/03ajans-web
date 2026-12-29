import type { Metadata } from "next";
import { PortfolioExperience } from "@/components/portfolio/PortfolioExperience";
import { listPortfolioTopics } from "@/lib/repository";
import { getVideoMeta } from "@/lib/media-urls";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portfolyo — Video Prodüksiyon & Marka Çalışmaları",
  description:
    "03Ajans tarafından üretilen dikey Reels videoları, tanıtım filmleri, kurumsal kimlik ve sosyal medya tasarım projeleri.",
};

export default async function PortfolioPage() {
  const topics = await listPortfolioTopics({ includeUnpublished: false });
  const headerVideo = getVideoMeta("ana-3");

  const totalVideos = topics.reduce(
    (sum, t) => sum + t.media.filter((m) => m.mediaType === "video").length,
    0
  );
  const totalImages = topics.reduce(
    (sum, t) => sum + t.media.filter((m) => m.mediaType === "image").length,
    0
  );

  return (
    <div className="bg-[#070709] text-[#f4f3ef]">
      <section className="relative min-h-[54vh] flex items-end overflow-hidden">
        <video
          src={headerVideo?.url ?? "/api/media/video/ana-3"}
          poster={headerVideo?.posterPath ?? "/media/posters/ana-3.webp"}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/55 to-[#070709]/35" />

        <div className="relative z-10 max-w-[1520px] w-full mx-auto px-6 sm:px-10 pt-32 pb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-3">
            <p className="font-mono text-xs text-[#cc1d1d] tracking-[0.16em]">
              03AJANS PORTFOLYO ARŞİVİ
            </p>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.03em] leading-[1.0]">
              Seçili markalar ve prodüksiyonlar
            </h1>
          </div>

          <div className="flex items-center gap-8 font-mono text-xs text-[#d4d4d8] tabular-nums">
            <div>
              <p className="text-3xl font-display font-semibold text-white">{topics.length}</p>
              <p className="text-[#9898a0] mt-0.5">Marka</p>
            </div>
            <div className="h-9 w-px bg-white/15" />
            <div>
              <p className="text-3xl font-display font-semibold text-white">{totalVideos}</p>
              <p className="text-[#9898a0] mt-0.5">Video</p>
            </div>
            <div className="h-9 w-px bg-white/15" />
            <div>
              <p className="text-3xl font-display font-semibold text-white">{totalImages}</p>
              <p className="text-[#9898a0] mt-0.5">Tasarım</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-[1520px] mx-auto px-6 sm:px-10">
          <PortfolioExperience topics={topics} />
        </div>
      </section>
    </div>
  );
}